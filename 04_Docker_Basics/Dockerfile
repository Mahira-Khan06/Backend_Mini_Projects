FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY shared ./shared
COPY 04_Docker_Basics/index.js ./04_Docker_Basics/
COPY 11_Docker_Compose_CI/index.js ./11_Docker_Compose_CI/
ENV HOST_IP=0.0.0.0 NODE_ENV=production
USER node
EXPOSE 3000
CMD ["node","04_Docker_Basics/index.js"]
