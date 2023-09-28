from flask import Flask
from views import views
import os
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
from datetime import timedelta

load_dotenv()
DB_HOST_MACHINE_IP = "173.212.222.37"

MONGO_USR_NAME = os.getenv("MONGO_USER")
MONGO_PASSWORD = os.getenv("MONGO_PASSWORD")

config = {
    "DEBUG": False,
    "TESTING": False,
    "TEMPLATES_AUTO_RELOAD": True,
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
    "MONGO_URI": f"mongodb://{MONGO_USR_NAME}:{MONGO_PASSWORD}@{DB_HOST_MACHINE_IP}:27017/BrowserAI?authSource=BrowserAI",
    "JWT_SECRET_KEY": os.getenv("JWT_SECRET_KEY"),
    "JWT_ACCESS_TOKEN_EXPIRES": timedelta(minutes=30),
    "JWT_REFRESH_TOKEN_EXPIRES": timedelta(minutes=30),
    "JWT_TOKEN_LOCATION": ['headers', 'cookies'],
    "JWT_COOKIE_SECURE": True,
    "JWT_COOKIE_HTTPONLY": True,
    "JWT_COOKIE_SAMESITE": "None",
    "JWT_COOKIE_CSRF_PROTECT": False,
}

app = Flask(__name__)
app.jinja_env.auto_reload = True
app.secret_key = os.getenv("FLASK_SECRET_KEY")
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')
JWTManager(app)

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5888)
