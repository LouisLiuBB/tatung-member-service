FROM node:20-alpine

WORKDIR /app

COPY myapp/package*.json ./myapp/
RUN cd myapp && npm install

COPY myapp ./myapp
COPY docker-entrypoint.sh ./docker-entrypoint.sh

WORKDIR /app/myapp

EXPOSE 3000

ENTRYPOINT ["/app/docker-entrypoint.sh"]
