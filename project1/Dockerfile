# # Use the official Node.js Alpine image for a small footprint
# FROM node:20-alpine

# # Set the working directory inside the container
# WORKDIR /app

# # Copy package files first to leverage Docker's cache layers
# COPY package.json package-lock.json ./

# # Install dependencies
# RUN npm install

# # Copy the rest of the application source code
# COPY . .

# # Expose the port your dev server runs on (usually 5173 for Vite or 3000 for CRA)
# EXPOSE 3000

# # Start the application in development mode
# CMD ["npm", "run", "dev"]


# ####################################################################################################################
# # STAGE 1: Build the application
# FROM node:20-alpine AS builder

# WORKDIR /app

# # Copy package files first for better caching
# COPY package.json package-lock.json ./

# # Install all dependencies (including devDeps needed for building)
# RUN npm install

# # Copy the rest of the source code
# COPY . .

# # Create the production build (usually outputs to a /dist folder)
# RUN npm run build

# # STAGE 2: Serve the application
# FROM node:20-alpine

# WORKDIR /app

# # Install 'serve' globally to host the static files
# RUN npm install -g serve

# # Copy ONLY the 'dist' folder from the builder stage
# # Replace 'dist' with 'build' if you are using Create React App
# COPY --from=builder /app/dist ./dist

# # Expose the port for your production server
# EXPOSE 3000

# # Start 'serve' to handle the static files
# CMD ["serve", "-s", "dist", "-l", "3000"]








# STAGE 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# STAGE 2: Serve with Nginx
FROM nginx:stable-alpine

# Copy our custom config that listens on 3000
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output to Nginx's serving directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Inform Docker we are using 3000
EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]