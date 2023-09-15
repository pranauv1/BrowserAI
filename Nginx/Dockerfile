FROM nginx:latest

#rm default conf file
RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/

#html fall backs
RUN mkdir -p /var/www/html/

COPY maintenance.html /var/www/html/
COPY 404.html /var/www/html/

EXPOSE 80