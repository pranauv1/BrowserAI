FROM python:3.8-slim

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

# cron for auto cleanup temp folder
RUN apt-get install -y cron
RUN echo "0 */4 * * * root python /app/cleanup.py" >> /etc/crontab

#supervisor to run both cron and uwsgi
RUN apt-get install -y supervisor && \
    apt-get clean
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 5500

CMD ["supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]

#uWSGI server
#CMD ["uwsgi", "--http", "127.0.0.1:5500", "--wsgi-file", "wsgi.py", "--processes", "2"]

#cron
#CMD ["cron", "-f"]