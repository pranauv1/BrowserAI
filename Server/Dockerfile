FROM python:slim

WORKDIR /app

# C-Compiler
RUN apt-get update && \
    apt-get install -y build-essential && \
    apt-get clean

COPY . /app

RUN pip install --upgrade pip

RUN pip install -r requirements.txt

#uWsgi
RUN pip install uwsgi

EXPOSE 5500

CMD ["uwsgi", "--http", "0.0.0.0:5500", "--wsgi-file", "wsgi.py", "--processes", "2"]