import urllib.parse
import uuid
from flask import redirect, request, Blueprint, make_response, current_app, url_for
import requests
from flask_pymongo import PyMongo
from pymongo import ReturnDocument
from flask_jwt_extended import (
    create_access_token,
    create_refresh_token,
    jwt_required,
    get_jwt_identity,
    set_access_cookies,
)
from flask_mail import Mail, Message
from itsdangerous import URLSafeTimedSerializer, SignatureExpired
import json
from datetime import datetime, timedelta
import time
import bcrypt
import stripe

import query

STRIPE_PUB_KEY = "pk_test_51NZ4plFxtW57kbXo1D1d8HQSODs4NgZMwF0j7cwVt04MFh7OeoXPI6irMUeYzWQhku0t2KiPndKl5vAVUCg0kREl008wPXo91P"
STRIPE_SECRET_KEY = "sk_test_51NZ4plFxtW57kbXo7Kk4bNSZ8OstR9un2rctXQi06S4eR2RkGKo5Pvj1t1269HBC4yhLgG8cxvfoGhpzKqaaTW4z00w7Ui8ywE"

stripe.api_key = STRIPE_SECRET_KEY

views = Blueprint(__name__, "views")


@views.route("/", methods=['GET'])
@jwt_required()
def get_user():
    # This path should return user's basic details (blocked status, tokens balance, and name)
    current_user = get_jwt_identity()
    # get user balance from db
    db = PyMongo(current_app).db
    user = db.users.find_one({"user_id": current_user})

    if user['blocked']:
        response = make_response(json.dumps(
            {"userName": user['name'], "balance": user['tokens_remaining'], "blocked": True}), 403)
    else:
        response = make_response(json.dumps(
            {"userName": user['name'], "balance": user['tokens_remaining']}), 200)

    return response


@views.route("/user", methods=['GET'])
@jwt_required()
def get_user_details():
    # This path should return user's all possible details
    current_user = get_jwt_identity()
    # get user details
    db = PyMongo(current_app).db
    user = db.users.find_one({"user_id": current_user})
    if user['blocked']:
        response = make_response(json.dumps({"msg": "AccountBlocked"}), 403)
    else:
        query = {
            "user_id": current_user,
        }
        projection = {
            "_id": 0,  # Exclude the _id field from the result
            "user_id": 0  # Exclude the user_id field from the result
        }
        # ----- Get The Usage -----
        usage = list(db.usage.find(query, projection))
        all_usage_days = {}
        for record in usage:
            for date, details in record.items():
                all_usage_days[date] = details

        # Remove older usage record (maintain only 30 usage records)
        if len(all_usage_days) > 30:
            dates_to_keep = list(all_usage_days.keys())[-30:]
        else:
            dates_to_keep = list(all_usage_days.keys())

        # create a new dict with only the last 30 days based on 'dates_to_keep'
        usage_obj_n_days = {
            date: value for date, value in all_usage_days.items() if date in dates_to_keep}

        # remove the old values from db
        for old_date in (date for date in all_usage_days.keys() if date not in dates_to_keep):
            db.usage.update_one(query, {"$unset": {old_date: 1}})

        # ----- Get The Activities -----
        all_activities = user['activity']
        # maintain only 10 activities
        if len(all_activities) > 10:
            updated_all_activities = all_activities[-10:]
            db.users.update_one(
                query, {"$set": {"activity": updated_all_activities}})
        else:
            updated_all_activities = all_activities

        response = make_response(json.dumps(
            {"userName": user['name'],
             "userEmail": user['email'],
             "isVerified": user['email_verified'],
             "accCreated": str(user['date_created'].date()),
             "totalQuries": user['total_queries'],
             "balance": user['tokens_remaining'],
             "activity": updated_all_activities,
             "usage": usage_obj_n_days
             }), 200)

    return response


@views.route("/refresh", methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    current_user = get_jwt_identity()
    new_access_token = create_access_token(identity=current_user)
    response = make_response(json.dumps({"msg": "AccessTokenRefreshed"}), 200)
    set_access_cookies(response, new_access_token)
    return response


@views.route("/login", methods=['POST'])
def login():
    # This path should return user's basic details (blocked status, tokens balance, and name) along with access cookies
    inputs = request.json
    db = PyMongo(current_app).db
    user = db.users.find_one({"email": inputs['email']})
    if user is None:
        # user not found
        response = make_response(json.dumps(
            {"msg": "CredsMissMatching"}), 401)
    else:
        if bcrypt.hashpw(inputs['password'].encode('utf-8'), user['password']) == user['password']:
            if user['blocked']:
                # user blocked
                response = make_response(json.dumps(
                    {"msg": "AccountBlocked"}), 403)
            else:
                usr_id = user['user_id']
                usr_name = user['name']
                balance = user['tokens_remaining']
                # Creating tokens
                access_token = create_access_token(identity=usr_id)
                refresh_token = create_refresh_token(identity=usr_id)
                # Set tokens as cookies
                response = make_response(json.dumps(
                    {"userName": usr_name, "balance": balance}), 200)
                response.set_cookie("access_token_cookie", access_token,
                                    samesite="None", secure=True)
                response.set_cookie("refresh_token_cookie", refresh_token, max_age=timedelta(days=30).total_seconds(),
                                    samesite="None", httponly=True, secure=True)
        else:
            # wrong password
            response = make_response(json.dumps(
                {"msg": "CredsMissMatching"}), 401)
    return response


@views.route("/signup", methods=['POST'])
def signup():
    # this path will signup a new user and returns access cookies
    inputs = request.json
    response = register_new_user(
        inputs['email'], inputs['password'], inputs["name"], False, is_google_callback=False)
    secret_serializer = URLSafeTimedSerializer(
        current_app.config['SECRET_KEY'])
    token = secret_serializer.dumps(inputs['email'], salt='confirm-email')
    verification_link = url_for(
        'views.verify_email', verify_token=token, _external=True)
    mail = Mail(current_app)
    msg = Message("QueryMate - Verify Your Email",
                  recipients=[inputs['email']])
    msg.html = f"""<h4>Hi {inputs['name']},<br>Thanks for signing up with QueryMate.</h4>
    <br>Please verify this email by clicking on the link below.<br><br><a href={verification_link}>{verification_link}</a><br><br>
    Note: <b>You will not be able to use QueryMate without verifying this email and this link will expire within the next 24 hours.</b><br>
    <i>If you didn't create an account with QueryMate you can ignore this email.</i>"""
    mail.send(msg)
    return response


@views.route("/verify_email/<verify_token>")
def verify_email(verify_token):
    # this path will verify user's email
    secret_serializer = URLSafeTimedSerializer(
        current_app.config['SECRET_KEY'])
    try:
        email = secret_serializer.loads(
            verify_token, salt='confirm-email', max_age=86400)
    except SignatureExpired:
        return "Token Expired! If your email is not verified, your account might have been automatically deleted by now. If you can still access your account, delete your account and signup again.", 400
    except:
        return "Token Invalid", 400

    db = PyMongo(current_app).db
    db.users.update_one({"email": email}, {"$set": {"email_verified": True}})

    return make_response(redirect("http://127.0.0.1:3000/account.html"))


@views.route("/recover", methods=['POST'])
def recover():
    # this path will send a password reset email to the given email
    inputs = request.json
    email = inputs['email']
    db = PyMongo(current_app).db
    # Check if email is already registered
    user = db.users.find_one({"email": email})
    secret_serializer = URLSafeTimedSerializer(
        current_app.config['SECRET_KEY'])
    if not user:
        return make_response(json.dumps({"msg": "UserNotFound"}), 404)
    if user['blocked']:
        return make_response(json.dumps({"msg": "UserBlocked"}), 403)
    token = secret_serializer.dumps(user['user_id'], salt='reset-password')
    encoded_token = urllib.parse.quote(token)
    reset_link = f"http://127.0.0.1:3000/reset?reset_token={encoded_token}"
    mail = Mail(current_app)
    msg = Message("QueryMate - Reset Your Password", recipients=[email])
    msg.html = f"""Hi {user['name']},<br><h4>Forgot your password?</h4>
    <br>Please follow the link below to change your password.<br><br><a href={reset_link}>{reset_link}</a><br><br>
    Note: If you didn't request for a password reset, <b>Please do not share the link above with anyone.</b><br>
    <i>The link will automatically expire within the next 30 minutes.</i>"""
    mail.send(msg)
    return make_response(json.dumps({"msg": "PasswordResetEmailSent"}), 200)


@views.route("/reset-password", methods=['POST'])
def reset_password():
    # this path will reset the password of the user
    inputs = request.json
    reset_token = urllib.parse.unquote(inputs['token'])
    secret_serializer = URLSafeTimedSerializer(
        current_app.config['SECRET_KEY'])
    try:
        user_id = secret_serializer.loads(
            reset_token, salt='reset-password', max_age=1800)
        print(user_id)
    except SignatureExpired:
        return "Token Expired", 498
    except:
        return "Token Invalid", 400
    new_pass = inputs['password']
    hashpass = bcrypt.hashpw(
        new_pass.encode('utf-8'), bcrypt.gensalt())
    db = PyMongo(current_app).db
    db.users.update_one({"user_id": user_id}, {
                        "$set": {"password": hashpass}})
    return make_response(json.dumps({"msg": "PasswordResetSuccess"}), 200)


@views.route('/auth/google', methods=['GET'])
def google_auth():
    # This path will return google oAuth client id
    client_id = '54480603175-d3md7jgj4r3a667hee9mov72a6vulk36.apps.googleusercontent.com'
    return {"client_id": client_id}, 200


@views.route('/auth/google/callback')
def google_auth_callback():
    # callbacks from google auth will fall here
    code = request.args.get('code')
    error = request.args.get('error')

    if error is not None:
        if error == "access_denied":
            return "Error: Access denied by user", 400
        return f"Error: ${error}", 400

    if code is None:
        return "Error: No code provided", 400

    client_id = '54480603175-d3md7jgj4r3a667hee9mov72a6vulk36.apps.googleusercontent.com'
    client_secret = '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'
    redirect_uri = 'http://127.0.0.1:5500/auth/google/callback'

    # Exchange the authorization code for an access token
    token_endpoint = 'https://oauth2.googleapis.com/token'
    token_data = {
        'code': code,
        'client_id': client_id,
        'client_secret': client_secret,
        'redirect_uri': redirect_uri,
        'grant_type': 'authorization_code'
    }
    response = requests.post(token_endpoint, data=token_data)
    if response.status_code == 200:
        token_info = response.json()
        access_token = token_info['access_token']
        user_info_endpoint = 'https://www.googleapis.com/oauth2/v2/userinfo'
        headers = {'Authorization': f'Bearer {access_token}'}
        user_info_response = requests.get(user_info_endpoint, headers=headers)

        if user_info_response.status_code == 200:
            user_info = user_info_response.json()
            first_name = user_info.get('given_name')
            email = user_info.get('email')
            email_verfied = user_info.get('verified_email')
            # create a new user with a random password
            regi_response = register_new_user(
                email, str(uuid.uuid4().hex), first_name, email_verfied, is_google_callback=True)
            return regi_response

    return "Error: Unable to authenticate user", 400


def register_new_user(email: str, password: str, user_name: str, is_email_valid: bool, is_google_callback: bool):
    db = PyMongo(current_app).db
    # Check if email is already registered
    user = db.users.find_one({"email": email})
    if user:
        # user already exist
        response = make_response(json.dumps(
            {"msg": "EmailAlreadyRegistered"}), 409)
        if is_google_callback:
            # return errors or redirect if auth from google
            if user['blocked']:
                # user blocked
                return "Error: Account blocked, please contact us via email.", 403
            else:
                # login user
                response = make_response(
                    redirect("http://127.0.0.1:3000/account.html"))
                access_token = create_access_token(identity=user['user_id'])
                refresh_token = create_refresh_token(identity=user['user_id'])
                response.set_cookie("access_token_cookie", access_token,
                                    samesite="None", secure=True)
                response.set_cookie("refresh_token_cookie", refresh_token, max_age=timedelta(days=30).total_seconds(),
                                    samesite="None", httponly=True, secure=True)
        return response
    else:
        # register new user
        hashpass = bcrypt.hashpw(
            password.encode('utf-8'), bcrypt.gensalt())
        user_id = str(uuid.uuid4().hex)
        notif_time = datetime.now().strftime("%d-%m-%y %H:%M:%S")
        db.users.insert_one({
            "email": email,
            "email_verified": is_email_valid,
            "name": user_name,
            "password": hashpass,
            "total_queries": 0,
            "user_id": user_id,
            "tokens_remaining": 0,
            "date_created": datetime.now(),
            "blocked": False,
            "activity": [{f"{notif_time}": f"👋 Hey {user_name}, welcome to QueryMate."}]
        })
        if is_google_callback:
            # return redirect if auth from google
            response = make_response(
                redirect("http://127.0.0.1:3000/account.html"))
        else:
            response = make_response(json.dumps(
                {"msg": "UserRegistered"}), 200)
        # create tokens
        access_token = create_access_token(identity=user_id)
        refresh_token = create_refresh_token(identity=user_id)
        response.set_cookie("access_token_cookie", access_token,
                            samesite="None", secure=True)
        response.set_cookie("refresh_token_cookie", refresh_token, max_age=timedelta(days=30).total_seconds(),
                            samesite="None", httponly=True, secure=True)

    return response


@views.route("/logout", methods=['POST'])
def logout():
    # this path will unset cookies
    response = make_response(json.dumps({"msg": "UserLoggedOut"}), 200)
    response.delete_cookie('refresh_token_cookie',
                           samesite="None", secure=True)
    response.delete_cookie('access_token_cookie',
                           samesite="None", secure=True)
    return response


@views.route("/support_email", methods=['POST'])
@jwt_required()
def support():
    current_user = get_jwt_identity()
    db = PyMongo(current_app).db
    user = db.users.find_one({"user_id": current_user})
    user_name = user['name']
    user_email = user['email']
    inputs = request.json
    message = inputs["message"]
    mail = Mail(current_app)
    msg = Message('QueryMate Priorty Support',
                  recipients=['prnvone@gmail.com'])
    msg.body = f"User: {user_name}\nEmail: {user_email}\nMessage: {message}"
    mail.send(msg)
    return {"msg": "MessageSent"}, 200


@views.route('/delete_user', methods=['POST'])
@jwt_required()
def delete_user():
    # this path will delete user from DB and unsets cookies
    current_user = get_jwt_identity()
    # delete user
    db = PyMongo(current_app).db
    db.users.delete_one({"user_id": current_user})
    db.usage.delete_one({"user_id": current_user})
    response = make_response(json.dumps({"msg": "UserDeleted"}), 200)
    response.delete_cookie('refresh_token_cookie',
                           samesite="None", secure=True)
    response.delete_cookie('access_token_cookie',
                           samesite="None", secure=True)
    return response


@views.route('/stripe_session', methods=['GET'])
@jwt_required()
def stripe_session():
    # This path will create a stripe session
    current_user = get_jwt_identity()
    session = stripe.checkout.Session.create(
        line_items=[
            {
                'price': 'price_1NZnwwFxtW57kbXoBt98Dr5N',
                'quantity': 1,
            }
        ],
        mode='payment',
        success_url='http://localhost:3000/account.html?payment_session_id={CHECKOUT_SESSION_ID}&payment_status=success',
        cancel_url='http://localhost:3000/account.html?payment_session_id={CHECKOUT_SESSION_ID}&payment_status=canceled',
        client_reference_id=current_user
    )
    return {
        'checkout_session_id': session['id'],
        'checkout_public_key': STRIPE_PUB_KEY
    }


@views.route('/stripe_webhooks', methods=['POST'])
def stripe_webhooks():
    # When user interacts with stripe checkout page, this hook will receive updates
    if request.content_length > 1024*1024:
        # 'Ignored: REQUEST_TOO_BIG'
        return {}, 400
    payload = request.get_data()
    sig_header = request.environ.get("HTTP_STRIPE_SIGNATURE")
    STRIPE_WEBHOOK_SECRET = 'whsec_0196ed5e76033113769e41c04a2065a2a44a621ecab56615ef19edd2fc8f6a8d'
    event = None

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, STRIPE_WEBHOOK_SECRET
        )
    except ValueError as e:
        # Invalid payload
        return {}, 400
    except stripe.error.SignatureVerificationError as e:
        # Invalid signature
        return {}, 400

    # Handle the checkout.session.completed event
    if event['type'] == 'checkout.session.completed':
        session = event['data']['object']
        # update user balance, and update activity
        user_id = session['client_reference_id']
        notif_time = datetime.now().strftime("%d-%m-%y %H:%M:%S")
        db = PyMongo(current_app).db
        db.users.update_one({"user_id": user_id}, {
                            "$inc": {"tokens_remaining": 350000},
                            "$push": {"activity": {notif_time: "🎉 Thank you! Your purchase for $20 was successful."}}})
    return {}, 200


# ------------ The General Routes (Chat Routes) ------------ #
REPLY_ERROR = {"tabID": "",
               "replay": "Somthing went wrong in my server!<br>Please try again in a while...",
               "isError": True}


@ views.route("/youtube_query", methods=['POST'])
@ jwt_required()
def youtube_query():
    print("Youtube Query")
    # Get inputs
    inputs = request.json
    try:
        # Get user & validate tokens
        current_user = get_jwt_identity()
        user_name = is_user_valid(current_user)
        # Do Query
        reply = query.youtube_query(inputs, user_name)
        if not reply['isError']:
            # Update Usage & Get balance
            balance = update_usage(current_user, "youtube", reply['usage'])
            reply["balance"] = balance
        status_code = 200

    except EmailNotVerifiedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Email not verfied! Please verify your email address."
        reply = REPLY_ERROR

    except BalanceExhaustedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your balance is exhausted. Please add more tokens to your account."
        reply = REPLY_ERROR

    except AccountBlockedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your account is blocked. Kindly contact us with your registered email to sort it out!"
        reply = REPLY_ERROR

    except Exception as e:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 500
        reply = REPLY_ERROR
        print("Youtube Query Error: "+str(e))

    response = make_response(json.dumps(reply), status_code)
    return response


@ views.route("/gmail_query", methods=['POST'])
@ jwt_required()
def gmail_query():
    print(f"Gmail Query")
    # Get inputs
    inputs = request.json
    try:
        # Get user
        current_user = get_jwt_identity()
        # validate user
        user_name = is_user_valid(current_user)
        # Do Query
        reply = query.gmail_query(inputs, user_name)
        if not reply['isError']:
            # Update Usage & Get balance
            balance = update_usage(current_user, "gmail", reply['usage'])
            reply["balance"] = balance
        status_code = 200

    except EmailNotVerifiedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Email not verfied! Please verify your email address."
        reply = REPLY_ERROR

    except BalanceExhaustedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your balance is exhausted. Please add more tokens to your account."
        reply = REPLY_ERROR

    except AccountBlockedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your account is blocked. Kindly contact us with your registered email to sort it out!"
        reply = REPLY_ERROR

    except Exception as e:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 500
        reply = REPLY_ERROR
        print("Gmail Query Error: "+str(e))

    response = make_response(json.dumps(reply), status_code)
    return response


@ views.route("/general_query", methods=['POST'])
@ jwt_required()
def general_query():
    print(f"General Query")
    # Get inputs
    inputs = request.json
    try:
        # Get user
        current_user = get_jwt_identity()
        # validate user
        user_name = is_user_valid(current_user)
        # TEMP
        REPLY_ERROR["tabID"] = inputs["tabID"]
        REPLY_ERROR["replay"] = "This is a test message from server"
        reply = REPLY_ERROR
        # TEMP
        # Do Query
        # reply = query.general_query(inputs, user_name)
        # Update Usage & Get balance
        balance = update_usage(current_user, "general", 10)  # reply["usage"])
        reply["balance"] = balance
        status_code = 200

    except EmailNotVerifiedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Email not verfied! Please verify your email address."
        reply = REPLY_ERROR

    except BalanceExhaustedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your balance is exhausted. Please add more tokens to your account."
        reply = REPLY_ERROR

    except AccountBlockedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your account is blocked. Kindly contact us with your registered email to sort it out!"
        reply = REPLY_ERROR

    except Exception as e:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        reply = REPLY_ERROR
        status_code = 500
        print("General Query Error: "+str(e))

    response = make_response(json.dumps(reply), status_code)
    return response


@ views.route("/pdf_query", methods=['POST'])
@ jwt_required()
def pdf_query():
    print("PDF Query")
    # Get inputs
    inputs = request.json
    try:
        # Get user
        current_user = get_jwt_identity()
        # validate user
        user_name = is_user_valid(current_user)
        # Do Query
        reply = query.pdf_query(inputs, user_name)
        if not reply['isError']:
            # Update Usage & Get balance
            balance = update_usage(current_user, "pdf", reply['usage'])
            reply["balance"] = balance
        status_code = 200

    except EmailNotVerifiedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Email not verfied! Please verify your email address."
        reply = REPLY_ERROR

    except BalanceExhaustedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your balance is exhausted. Please add more tokens to your account."
        reply = REPLY_ERROR

    except AccountBlockedException:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 200
        REPLY_ERROR["replay"] = "Your account is blocked. Kindly contact us with your registered email to sort it out!"
        reply = REPLY_ERROR

    except Exception as e:
        REPLY_ERROR["tabID"] = inputs["tabID"]
        status_code = 500
        reply = REPLY_ERROR
        print("PDF Query Error: "+str(e))

    response = make_response(json.dumps(reply), status_code)
    return response


@ views.route("/delete_embeddings", methods=['POST'])
@ jwt_required()
def delete_embeddings():
    print("Delete Embedds")
    try:
        inputs = request.json
        query.delete_embeddings(inputs['tabID'])
        return {'message': 'Embeddings deleted successfully.'}, 200
    except Exception as e:
        print("Delete Embeddings Error: "+str(e))
        return {'message': 'An error occurred while deleting embeddings.'}, 500


class EmailNotVerifiedException(Exception):
    pass


class BalanceExhaustedException(Exception):
    pass


class AccountBlockedException(Exception):
    pass


def is_user_valid(user_id: str):
    """
    Given User's ID check's if user's email is verified and user has enough balance.

    Args:
        user_id (str): user's id.

    Returns:
        user_name (str): User's first name.
    """
    db = PyMongo(current_app).db
    user = db.users.find_one({"user_id": user_id})

    if not user['email_verified']:
        raise EmailNotVerifiedException()
    if user['tokens_remaining'] <= 0:
        raise BalanceExhaustedException()
    if user['blocked']:
        raise AccountBlockedException()
    return user['name'].split()[0]


def update_usage(user_id: str, usage_type: str, usage: int):
    """
    Given User's ID and Usage, Updates the usage in the database and returns the balance.

    Args:
        user_id (str): user's id.
        usage_type (str): usage type (e.g: youtube/gmail/general/pdf)
        usage (int): usage returned from query (tokens count).

    Returns:
        int: Balance after updating.
    """
    db = PyMongo(current_app).db

    # Update & Get user details
    user = db.users.find_one_and_update(
        {"user_id": user_id},
        {'$inc': {'tokens_remaining': - usage, 'total_queries': 1}},
        return_document=ReturnDocument.AFTER
    )

    # Update usage doc
    today = datetime.now().strftime("%d/%m/%y")
    usage_doc = db.usage.find_one({"user_id": user_id})

    if usage_doc is None or today not in usage_doc:
        # Create new entry
        db.usage.update_one({"user_id": user_id},
                            {"$set": {today: {usage_type: usage}}},
                            upsert=True)
    else:
        old_usage = usage_doc[today].get(usage_type, 0)

        # Update the values
        db.usage.update_one({"user_id": user_id},
                            {'$set': {f"{today}.{usage_type}": old_usage + usage}})

    return user['tokens_remaining']
