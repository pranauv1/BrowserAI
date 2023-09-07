FROM python:alpine3.18

RUN mkdir /app
WORKDIR /app

# Install build dependencies for uWSGI
RUN apk add --no-cache build-base python3-dev linux-headers

COPY . /app

RUN pip install --upgrade pip

RUN pip install uwsgi flask

EXPOSE 5200

CMD ["uwsgi", "--http", "0.0.0.0:5200", "--wsgi-file", "wsgi.py", "--processes", "1"]