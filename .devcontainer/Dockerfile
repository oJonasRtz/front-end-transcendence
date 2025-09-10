FROM mcr.microsoft.com/devcontainers/typescript-node:1-20-bullseye

# Install additional tools
RUN apt-get update && apt-get install -y \
    git \
    curl \
    wget \
    vim \
    nano \
    && rm -rf /var/lib/apt/lists/*

# Set up git configuration (you can override these in your devcontainer)
RUN git config --global init.defaultBranch main

# Install global npm packages that might be useful
RUN npm install -g \
    @types/node \
    typescript \
    eslint \
    prettier

# Set the working directory
WORKDIR /workspaces/front-transcendence

# Copy package files first for better caching
COPY package*.json ./
COPY front-end/package*.json ./front-end/

# Install dependencies
RUN cd front-end && npm install

# Expose the development port
EXPOSE 5173

# Set the default command
CMD ["bash"]
