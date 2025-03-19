# Gunakan base image untuk Nuxt 3
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json dan package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy semua kode proyek
COPY . .

# Build aplikasi
RUN npm run build

# Jalankan Nuxt dalam mode produksi
CMD ["npm", "run", "start"]