from flask import Flask
from views import views
from flask_cors import CORS
from flask_jwt_extended import JWTManager
import os
from datetime import timedelta

config = {
    "DEBUG": True,  # False in prod
    "TESTING": False,  # Fasle in prod
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
    "SECRET_KEY": "test-secret-key",
    "JWT_SECRET_KEY": "test-jwt-secret-key",
    "JWT_ACCESS_TOKEN_EXPIRES": timedelta(minutes=30),
    "JWT_REFRESH_TOKEN_EXPIRES": timedelta(days=30),
    "JWT_TOKEN_LOCATION": ['headers', 'cookies'],
    "JWT_COOKIE_SECURE": True,
    "JWT_COOKIE_HTTPONLY": True,
    "JWT_COOKIE_SAMESITE": "None",
    "JWT_COOKIE_CSRF_PROTECT": False,
    "MONGO_URI": "mongodb://127.0.0.1:27017/QueryMate",
    "MAIL_SERVER": 'smtp.gmail.com',
    "MAIL_PORT": 587,
    "MAIL_USE_SSL": False,
    "MAIL_USE_TLS": True,
    "MAIL_USERNAME": 'prnvone@gmail.com',
    "MAIL_PASSWORD": 'oritdqsbivvwulgy',
    "MAIL_DEFAULT_SENDER": 'prnvone@gmail.com',
}

app = Flask(__name__)
app.jinja_env.auto_reload = True
app.secret_key = os.urandom(12).hex()
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')
CORS(app, supports_credentials=True)
JWTManager(app)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5500)
