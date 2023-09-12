FROM python:alpine

WORKDIR /app

# C-Compiler
RUN apk add --no-cache build-base python3-dev linux-headers

COPY . /app

RUN pip install --upgrade pip

RUN pip install uwsgi flask Flask-JWT-Extended Flask-PyMongo python-dotenv

EXPOSE 5888

CMD ["uwsgi", "--http", "0.0.0.0:5888", "--wsgi-file", "wsgi.py", "--processes", "1"]