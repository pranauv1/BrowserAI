from flask import Flask
from views import views
import os

config = {
    "DEBUG": False,
    "TESTING": False,
    "TEMPLATES_AUTO_RELOAD": True,
    "SESSION_PERMANENT": False,
    "SESSION_TYPE": "filesystem",
}

app = Flask(__name__)
app.jinja_env.auto_reload = True
app.secret_key = "This_is_a_Secret_Key"
app.config.from_mapping(config)
app.register_blueprint(views, url_prefix='/')

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5200)
