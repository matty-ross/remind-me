FROM node:26

WORKDIR /app

RUN npm install --global @ionic/cli@7.2.1

COPY --chmod=755 docker-entrypoint.sh /usr/local/bin/docker-entrypoint

COPY . .

EXPOSE 8100

ENTRYPOINT [ "docker-entrypoint" ]
