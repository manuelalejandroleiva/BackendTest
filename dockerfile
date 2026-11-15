# Usamos Node 22 LTS, que es estable para Prisma
FROM node:22-alpine

# Instalamos dependencias del sistema necesarias para Prisma y para compilar módulos nativos (better-sqlite3)
RUN apk add --no-cache openssl python3 make g++

WORKDIR /app

# Copiamos los archivos de dependencias
COPY package.json yarn.lock ./

# Instalamos las dependencias
RUN yarn install --frozen-lockfile

# Copiamos el resto del código
COPY . .

# Generamos el cliente de Prisma
RUN npx prisma generate

# Exponemos el puerto (según tu server.js es el 3000)
EXPOSE 3000

# Comando para arrancar la app
CMD ["node", "src/server.js"]