# FROM node:22.14.0-alpine AS build
FROM node:22.14-alpine 

# Set working directory
WORKDIR /app

# Install specific npm version
RUN npm install -g npm@11.2.0

# Copy project files into the image
COPY package*.json ./

# Copy local yFiles .tgz dependency explicitly
COPY lib/yfiles-26.0.3.tgz ./lib/

RUN npm install

# added for to serve the build
# RUN npm i -g serve

# Copy source files
COPY . .

# Expose Vite dev and HMR ports
EXPOSE 5173 24678

# Start Vite dev serverx # old version
CMD ["npm", "run", "dev"] 
# CMD [ "serve", "-s", "dist" ] # serve -s dist 

# Healthcheck
#HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
#  CMD curl --fail http://localhost:3001 || exit 1

# ---- Production stage ----
# FROM nginx:alpine
# COPY --from=build /app/dist /usr/share/nginx/html

# # Optional: Custom Nginx config for SPA routing
# # COPY nginx.conf /etc/nginx/conf.d/default.conf

# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]