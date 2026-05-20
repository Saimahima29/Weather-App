# Use lightweight Node.js image
FROM node:20-alpine

# Install git (required for cloning)
RUN apk add --no-cache git

# Set working directory
WORKDIR /app

# Clone your backend repository
RUN git clone https://github.com/DIVYA865-M/weather-aws-backend.git .

# Install dependencies
RUN npm install

# Expose backend port
EXPOSE 5000

# Start backend server
CMD ["npm", "run", "dev"]
