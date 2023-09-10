FROM python:slim

WORKDIR /app

# C-Compiler
RUN apt-get update && \
    apt-get install -y build-essential && \
    apt-get clean

COPY . /app

RUN pip install --upgrade pip

RUN pip install uwsgi flask Flask-JWT-Extended Flask-PyMongo

EXPOSE 5888

CMD ["uwsgi", "--http", "0.0.0.0:5888", "--wsgi-file", "wsgi.py", "--processes", "1"]