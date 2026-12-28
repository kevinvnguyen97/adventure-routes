# Use a lightweight Node base image
FROM node:24-alpine AS development

WORKDIR /app

# Copy frontend dependencies
COPY frontend/package*.json ./

RUN npm install

# Copy frontend source code and shared modules
COPY frontend/ ./
COPY shared/ /shared/

EXPOSE 5173

# Run Vite dev server and expose it to the network
CMD ["npm", "run", "dev", "--", "--host"]