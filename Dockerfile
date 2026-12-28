FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Files from public/ keep the mode they had on the computer that builds the image.
# With a strict umask that is 0600, and nginx then answers 403 for them.
RUN npm run build && chmod -R a+rX dist

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
