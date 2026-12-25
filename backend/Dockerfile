# -- Build stage --
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json .npmrc ./
RUN npm ci
COPY . .
RUN npm run build

# -- Production stage --
FROM node:22-alpine
RUN apk add --no-cache postgresql16-client
WORKDIR /app
ENV NODE_ENV=production

RUN mkdir -p /var/backups/asm360

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

EXPOSE 4100
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost:4100/api/health || exit 1

CMD ["node", "dist/main"]
