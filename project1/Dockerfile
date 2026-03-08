# Use the official Node.js Alpine image for a small footprint
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker's cache layers
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Expose the port your dev server runs on (usually 5173 for Vite or 3000 for CRA)
EXPOSE 3000

# Start the application in development mode
CMD ["npm", "run", "dev"]