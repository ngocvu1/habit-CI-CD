FROM node:20-alpine as builder

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY . .

RUN npm run build

RUN npm prune --production

FROM node:20-alpine as runner

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules

COPY --from=builder /app/dist ./dist

COPY package*.json ./

ENV NODE_ENV=production

EXPOSE 3001

CMD [ "node","dist/main.js" ]