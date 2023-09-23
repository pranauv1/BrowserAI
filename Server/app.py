from flask import Flask
from views import views
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
import os
from datetime import timedelta

load_dotenv()
DB_HOST_MACHINE_IP = "173.212.222.37"

MONGO_USR_NAME = os.getenv("MONGO_USER")
MONGO_PASSWORD = os.getenv("MONGO_PASSWORD")
MONGO_AUTH_SOURCE = os.getenv("MONGO_AUTH_SOURCE")

config = {
    "DEBUG": True,  # False in prod
    "TESTING": False,  # Fasle in prod
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
    "JWT_SECRET_KEY": os.getenv("JWT_SECRET_KEY"),
    "JWT_ACCESS_TOKEN_EXPIRES": timedelta(minutes=30),
    "JWT_REFRESH_TOKEN_EXPIRES": timedelta(days=30),
    "JWT_TOKEN_LOCATION": ['headers', 'cookies'],
    "JWT_COOKIE_SECURE": True,
    "JWT_COOKIE_HTTPONLY": True,
    "JWT_COOKIE_SAMESITE": "None",
    "JWT_COOKIE_CSRF_PROTECT": False,
    "MONGO_URI": f"mongodb://{MONGO_USR_NAME}:{MONGO_PASSWORD}@{DB_HOST_MACHINE_IP}:27017/QueryMate?authSource={MONGO_AUTH_SOURCE}",
    "MAIL_SERVER": 'smtp.gmail.com',
    "MAIL_PORT": 587,
    "MAIL_USE_SSL": False,
    "MAIL_USE_TLS": True,
    "MAIL_USERNAME": 'prnvone@gmail.com',
    "MAIL_PASSWORD": os.getenv("SMTP_PASSWORD"),
    "MAIL_DEFAULT_SENDER": 'prnvone@gmail.com',
}

app = Flask(__name__)
app.jinja_env.auto_reload = True
app.secret_key = os.getenv("FLASK_SECRET_KEY")
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')
CORS(app, supports_credentials=True)
JWTManager(app)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5500)
