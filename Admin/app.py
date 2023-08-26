from flask import Flask
from views import views
import os
from flask_jwt_extended import JWTManager
from datetime import timedelta

config = {
    "DEBUG": True,
    "TESTING": True,
    "TEMPLATES_AUTO_RELOAD": True,
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
    'SEND_FILE_MAX_AGE_DEFAULT': 0, #Remove this line on production
    "MONGO_URI": "mongodb://127.0.0.1:27017/QueryMate",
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
app.secret_key = os.urandom(12).hex()
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')
JWTManager(app)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5888,)
