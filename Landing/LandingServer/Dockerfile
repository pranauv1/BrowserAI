FROM python:3.8-alpine3.14

RUN mkdir /app
WORKDIR /app

# Install build dependencies for uWSGI
RUN apk add --no-cache build-base python3-dev linux-headers pcre-dev

COPY . /app

RUN pip install --upgrade pip

RUN pip install uwsgi flask

EXPOSE 5200

CMD ["uwsgi", "--http", "127.0.0.1:5200", "--wsgi-file", "wsgi.py", "--processes", "1"]