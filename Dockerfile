FROM nginx:stable-alpine
WORKDIR /usr/share/nginx/html
COPY index.html app.js style.css logo.png concert.jpg space.jpg sport.jpg robots.txt sitemap.xml ./
COPY app-players/ ./app-players/
COPY blog/ ./blog/
COPY contact/ ./contact/
COPY faq/ ./faq/
COPY privacy/ ./privacy/
COPY refunds/ ./refunds/
COPY reseller/ ./reseller/
COPY setup-guide/ ./setup-guide/
COPY subscription/ ./subscription/
COPY terms/ ./terms/
EXPOSE 80
