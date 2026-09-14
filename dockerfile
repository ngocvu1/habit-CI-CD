# === STAGE 1: Base & Dependencies ===
FROM node:20-alpine AS deps
WORKDIR /app

COPY package*.json ./
# Cài đặt toàn bộ dependencies (bao gồm devDependencies cho việc build)
RUN npm ci

# === STAGE 2: Development (Dùng cho Docker Compose ở Local) ===
FROM node:20-alpine AS development
WORKDIR /app

COPY package*.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY . .

CMD ["npm", "run", "start:dev"]

# === STAGE 3: Builder (Dùng cho Production Build) ===
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Chạy build code NestJS/TypeScript ra thư mục dist
RUN npm run build

# Bỏ devDependencies, chỉ giữ lại Production Dependencies
ENV NODE_ENV=production
RUN npm prune --production && npm cache clean --force

# === STAGE 4: Production Runner (Image siêu nhẹ & An toàn) ===
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# BẢO MẬT: Sử dụng non-root user có sẵn của Alpine Node
USER node

# Copy kết quả đã build từ stage builder (với đúng quyền truy cập của user node)
COPY --chown=node:node --from=builder /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/dist ./dist
COPY --chown=node:node --from=builder /app/package*.json ./

EXPOSE 3001

CMD ["node", "dist/main.js"]