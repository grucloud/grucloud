FROM node:26-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --ignore-scripts
COPY MockServer.js MockServerRun.js config.js logger.js ./
CMD ["node", "./MockServerRun.js"]
