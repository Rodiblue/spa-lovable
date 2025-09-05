FROM node:22.14.0-alpine AS build

# Set working directory
WORKDIR /app

# Install specific npm version
RUN npm install -g npm@11.2.0

# Copy project files into the image
COPY package*.json ./

# Copy local yFiles .tgz dependency explicitly
COPY lib/yfiles-26.0.3.tgz ./lib/

RUN npm install

# Copy source files
COPY . .

# Expose Vite dev and HMR ports
# EXPOSE 5173 24678

# Build the Project
RUN npm run build    # outputs to /app/dist

# ---- runtime stage ----
FROM nginx:alpine
# Nginx config for an SPA
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Static files
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 5173 24678

CMD ["nginx", "-g", "daemon off;"]

# Healthcheck
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl --fail http://localhost:3000 || exit 1