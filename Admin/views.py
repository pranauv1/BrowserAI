from datetime import datetime, timedelta
import os
from flask import make_response, request, render_template, Blueprint, current_app
from flask_pymongo import PyMongo
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from dotenv import load_dotenv
load_dotenv()

views = Blueprint(__name__, "views")

JWT_ID_ADMIN = "this-is-admin"

@views.route("/login")
def login():
    return render_template("login.html")


@views.route("/admin_login", methods=['POST'])
def handle_login():
    inputs = request.json

    if inputs['password'] == os.getenv("ADMIN_LOGIN_PASSWORD"):
        access_token = create_access_token(identity=JWT_ID_ADMIN)
        response = make_response("success", 200)
        response.set_cookie("access_token_cookie", access_token, max_age=timedelta(minutes=30).total_seconds(),
                            samesite="None", secure=True)
        return response
    else:
        return "worng password", 401


@views.route("/admin_logout", methods=['POST'])
def handle_logout():
    response = make_response("success", 200)
    response.delete_cookie('access_token_cookie',
                           samesite="None", secure=True)
    return response

@views.route("/")
@jwt_required()
def home():
    jwt_id = get_jwt_identity()
    if jwt_id != JWT_ID_ADMIN:
        return "token error", 401

    db = PyMongo(current_app).db
    tot_users = db.users.count_documents({})
    unveri_users = list(db.users.find({'email_verified': False}))

    unveri_usr_list = []
    for user in unveri_users:
        unveri_usr_list.append(f"{user['email']} - ({user['date_created']})")

    return render_template("index.html", tot_users=tot_users, unveri_users=unveri_usr_list)


@views.route("/usr/<email>", methods=['GET'])
@jwt_required()
def search_user(email):
    jwt_id = get_jwt_identity()
    if jwt_id != JWT_ID_ADMIN:
        return "token error", 401

    db = PyMongo(current_app).db
    user = db.users.find_one({"email": email})
    if user is None:
        return f"No records found for \"{email}\""
    usr_email = user['email']
    usr_name = user['name']
    email_status = user['email_verified']
    tot_ques = user['total_queries']
    tok_balance = user['tokens_remaining']
    acc_blocked = user['blocked']
    usr_activity = user['activity']
    account_time = user['date_created']

    usage = list(db.usage.find(
        {"user_id": user['user_id']}, {"_id": 0, "user_id": 0}))
    all_usage_days = {}
    for record in usage:
        for date, details in record.items():
            all_usage_days[date] = details
    return render_template("user.html", usr_email=usr_email, usr_name=usr_name, email_status=email_status, account_time=account_time, tot_ques=tot_ques, tok_balance=tok_balance, acc_blocked=acc_blocked, usr_activity=usr_activity, usage=all_usage_days)


@views.route("/add_activity/<email>", methods=['POST'])
@jwt_required()
def new_activity(email):
    jwt_id = get_jwt_identity()
    if jwt_id != JWT_ID_ADMIN:
        return "token error", 401

    inputs = request.json
    message = inputs['message']
    db = PyMongo(current_app).db
    user = db.users.find_one({"email": email})
    if user is None:
        return "user not found", 404

    notif_time = datetime.now().strftime("%d-%m-%y %H:%M:%S")
    db.users.update_one({"user_id": user['user_id']}, {
        "$push": {"activity": {notif_time: message}}})
    return "updated", 200


@views.route("/update_tokens/<email>", methods=['POST'])
@jwt_required()
def update_tokens(email):
    jwt_id = get_jwt_identity()
    if jwt_id != JWT_ID_ADMIN:
        return "token error", 401

    inputs = request.json
    tokens = inputs['tokens']
    db = PyMongo(current_app).db
    user = db.users.find_one({"email": email})
    if user is None:
        return "user not found", 404

    db.users.update_one({"user_id": user['user_id']}, {
        "$set": {"tokens_remaining": tokens}})
    return "updated", 200


@views.route("/block_usr/<email>", methods=['POST'])
@jwt_required()
def block_user(email):
    jwt_id = get_jwt_identity()
    if jwt_id != JWT_ID_ADMIN:
        return "token error", 401

    db = PyMongo(current_app).db
    user = db.users.find_one({"email": email})
    if user is None:
        return "user not found", 404

    if user['blocked']:
        db.users.update_one({"email": email}, {"$set": {"blocked": False}})
    else:
        db.users.update_one({"email": email}, {"$set": {"blocked": True}})
    return "updated", 200


@views.route("/delete_usr/<email>", methods=['POST'])
@jwt_required()
def delete_user(email):
    jwt_id = get_jwt_identity()
    if jwt_id != JWT_ID_ADMIN:
        return "token error", 401

    db = PyMongo(current_app).db
    user = db.users.find_one({"email": email})
    if user is None:
        return "user not found", 404

    db.usage.delete_one({"user_id": user['user_id']})
    db.users.delete_one({"user_id": user['user_id']})
    return "user deleted", 200
