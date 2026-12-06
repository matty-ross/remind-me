FROM node:26

WORKDIR /app

RUN npm install --global @ionic/cli@7.2.1

COPY package*.json ./

RUN npm install --production

COPY . .

EXPOSE 8100

CMD [ "ionic", "serve", "--host", "0.0.0.0", "--port", "8100" ]
