FROM node:22-alpine as build
RUN mkdir -p /home/node/app/node_modules && chown -R node:node /home/node/app
WORKDIR /home/node/app
COPY --chown=node package*.json ./
USER node
RUN npm install
COPY --chown=node:node . .
RUN npm run build

FROM node:22-alpine
RUN mkdir -p /home/node/app && chown -R node:node /home/node/app
WORKDIR /home/node/app
COPY --from=build /home/node/app/.output .
EXPOSE 3000
CMD [ "node", "./server/index.mjs" ]
