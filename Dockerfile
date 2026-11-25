FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package.json package-lock.json ./

COPY prisma ./prisma

RUN npm ci

COPY . .

RUN npm run build



EXPOSE 3000

CMD ["npm", "start"]