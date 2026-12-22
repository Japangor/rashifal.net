FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci 2>/dev/null || npm install
COPY . .
RUN npm run build

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=80
ENV STATIC_ROOT=/app/dist
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev 2>/dev/null || npm install --omit=dev
COPY --from=build /app/dist ./dist
COPY --from=build /app/dist-ssr ./dist-ssr
COPY server.mjs ./
COPY server ./server
COPY lib ./lib
COPY scripts ./scripts
COPY src/i18n/indexable.json ./src/i18n/indexable.json
EXPOSE 80
CMD ["node", "server.mjs"]