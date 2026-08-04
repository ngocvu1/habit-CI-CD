# === STAGE 1: Development (Dùng cho máy local với Docker Compose) ===
FROM node:20-alpine AS development

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .
# (Không chạy npm run build ở stage này!)


# === STAGE 2: Builder (Dùng để build file dist cho Production) ===
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
# Tận dụng node_modules đã cài ở stage dev
COPY --from=development /app/node_modules ./node_modules

COPY . .

RUN npm run build

# Lọc bỏ devDependencies để chuẩn bị cho Production
ENV NODE_ENV=production
RUN npm ci --omit=dev && npm cache clean --force


# === STAGE 3: Runner (Ảnh Production siêu nhẹ) ===
FROM node:20-alpine AS runner

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

EXPOSE 3001

CMD [ "node", "dist/main.js" ]