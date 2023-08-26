from flask import Flask
from views import views
import os

config = {
    "DEBUG": True,
    "TESTING": True,
    "TEMPLATES_AUTO_RELOAD": True,
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
    'SEND_FILE_MAX_AGE_DEFAULT': 0 #Remove this line on production
}

app = Flask(__name__)
app.jinja_env.auto_reload = True
app.secret_key = os.urandom(12).hex()
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')

if __name__ == '__main__':
    # Session(app)
    app.run(debug=True, host='0.0.0.0', port=5200,)
