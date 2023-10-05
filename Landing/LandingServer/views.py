import os
from flask import abort, Blueprint, send_from_directory

views = Blueprint(__name__, "views")


@views.route("/")
def home():
    return send_from_directory("dist", "index.html")


@views.route("/login")
def login():
    return send_from_directory("dist", "login.html")


@views.route("/signup")
def signup():
    return send_from_directory("dist", "signup.html")


@views.route("/recovery")
def recovery():
    return send_from_directory("dist", "recovery.html")

@views.route("/reset")
def reset():
    return send_from_directory("dist", "reset.html")

@views.route("/account")
def account():
    return send_from_directory("dist", "account.html")


@views.route("/legal")
def legal():
    return send_from_directory("dist", "legal.html")


@views.route('/<path:filename>')
def serve_static(filename):
    root_dir = os.path.dirname(os.path.realpath(__file__))
    file_path = os.path.join(root_dir, 'dist', filename)

    if os.path.exists(file_path):
        return send_from_directory(os.path.join(root_dir, 'dist'), filename)
    else:
        abort(404)
