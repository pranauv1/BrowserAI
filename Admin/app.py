from flask import Flask
from views import views
import os
from flask_jwt_extended import JWTManager
from datetime import timedelta

HOST_MACHINE_IP = "172.25.112.1"

config = {
    "DEBUG": False,
    "TESTING": False,
    "TEMPLATES_AUTO_RELOAD": True,
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
    "MONGO_URI": f"mongodb://{HOST_MACHINE_IP}:27017/QueryMate",
    "JWT_SECRET_KEY": "test-jwt-secret-key",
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
app.secret_key = "Admin_Super_Secret_Key"
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')
JWTManager(app)

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5888)
