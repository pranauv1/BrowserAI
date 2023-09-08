FROM python:alpine3.18

WORKDIR /app

# Install build dependencies for uWSGI
RUN apk add --no-cache build-base python3-dev linux-headers

COPY . /app

RUN pip install uwsgi flask Flask-JWT-Extended Flask-PyMongo -q

EXPOSE 5888

CMD ["uwsgi", "--http", "0.0.0.0:5888", "--wsgi-file", "wsgi.py", "--processes", "1"]