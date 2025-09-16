# Imagen base oficial de Node
FROM node:22-alpine

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Copiar el resto de los archivos (src y public)
COPY . .

# Instalar dependencias, crear build de producción y limpiar node_modules
RUN npm install \
    && npm install -g serve@latest \
    && npm run build \
    && rm -rf node_modules

# Exponer el puerto donde se sirve la app
EXPOSE 3000

# Comando para ejecutar la app
CMD ["serve", "-s", "dist"]
