FROM nginx:latest

#replace default conf file
RUN rm /etc/nginx/nginx.conf
COPY nginx.conf /etc/nginx/nginx.conf

#html fall backs
RUN mkdir -p /var/www/html/

COPY maintenance.html /var/www/html/
COPY 404.html /var/www/html/

# Set the ownership to the user/group Nginx runs as
RUN chown -R nginx:nginx /var/www/html

#Install vim
RUN ["apt-get", "update"]
RUN ["apt-get", "install", "-y", "vim"] 

EXPOSE 80