FROM node:24-alpine AS frontend-dependencies

WORKDIR /app

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./frontend/
COPY shared/ ./shared/

FROM frontend-dependencies AS development

EXPOSE 5173

CMD ["npm", "--prefix", "frontend", "run", "dev", "--", "--host", "0.0.0.0"]

FROM frontend-dependencies AS build

ARG VITE_GOOGLE_MAPS_API_KEY
ARG VITE_GOOGLE_MAPS_ID
# ENV VITE_GOOGLE_MAPS_API_KEY=${VITE_GOOGLE_MAPS_API_KEY}
# ENV VITE_GOOGLE_MAPS_ID=${VITE_GOOGLE_MAPS_ID}
RUN npm --prefix frontend run build

FROM nginx:alpine AS production

COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/frontend/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
