FROM node:22-alpine AS dependencies
WORKDIR /app
COPY package*.json \.
RUN npm ci --omit=dev
FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules
USER node
COPY --chown=node:node . .
EXPOSE 3000
CMD ["npm","start"]