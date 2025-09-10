# Transcendence FrontEnd Project Setup Guide

## Prerequisites

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js)
- **Git**

## Quick Start

### 1. Install Dependencies
```bash
# Navigate to the frontend directory
cd front-end

# Install all dependencies
npm install
```

### 2. Run the Development Server
```bash
# Start the development server
npm run dev
```

The application will be available at: `http://localhost:5173`

### 3. Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Development Container Setup

### Option 1: Using VS Code Dev Containers

1. **Install the Dev Containers extension** in VS Code
2. **Open the project** in VS Code
3. **Click "Reopen in Container"** when prompted, or use Command Palette:
   - `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "Dev Containers: Reopen in Container"
   - Select it

### Option 2: Using Docker Compose

```bash
# Build and start the container
cd .devcontainer
docker-compose up -d

# Access the container
docker-compose exec transcendence-frontend bash

# Inside the container, navigate to frontend and start dev server
cd front-end
npm run dev
```

## Project Structure

```
front-transcendence/
├── .devcontainer/          # Dev container configuration
│   ├── devcontainer.json   # VS Code dev container config
│   ├── Dockerfile         # Custom Docker image
│   └── docker-compose.yml # Docker Compose setup
├── front-end/             # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context providers
│   │   └── types.ts       # TypeScript type definitions
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
└── README.md
```

## Technology Stack

- **Frontend Framework**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.0
- **Styling**: Tailwind CSS 3.4.17
- **Routing**: React Router DOM 7.8.2
- **Icons**: Lucide React 0.542.0
- **Linting**: ESLint with TypeScript support

### Hot Reload
The development server supports hot module replacement (HMR), so changes to your code will automatically refresh in the browser.

### Port Configuration
- **Default Port**: 5173 (Vite dev server)
- **Alternative Port**: 3000 (if 5173 is occupied)

### Environment Variables
Create a `.env` file in the `front-end` directory for environment-specific variables:

```env
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=Transcendence
```

## Troubleshooting

### Port Already in Use
If port 5173 is already in use:/, kill or change port.
```bash
npm run dev -- --port 3000
```

### Node Version Issues
Make sure you're using Node.js 18 or higher:
```bash
node --version
npm --version
```

### Permission Issues (Linux/Mac)
If you encounter permission issues:
```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
```

### Clear Cache
If you encounter build issues:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```