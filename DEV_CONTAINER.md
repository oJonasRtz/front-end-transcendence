# 🐳 Dev Container Setup - Transcendence Frontend Project

## What's Included

### **Base Environment**
- **Node.js 20** with TypeScript support
- **npm** package manager
- **Git** for version control
- **GitHub CLI** for repository management
- **Docker-in-Docker** for containerized development

### **VS Code Extensions**
- **Tailwind CSS IntelliSense** - Autocomplete for Tailwind classes
- **Prettier** - Code formatting
- **ESLint** - Code linting and error detection
- **TypeScript** - Enhanced TypeScript support
- **React Snippets** - React component snippets
- **Auto Rename Tag** - Automatically rename paired HTML/JSX tags
- **Path IntelliSense** - Autocomplete for file paths
- **HTML/CSS Support** - Enhanced HTML and CSS support
- **CSS Peek** - Go to CSS definitions
- **NPM Scripts** - Run npm scripts from VS Code
- **NPM IntelliSense** - Autocomplete for npm packages

### **Pre-configured Settings**
- **Format on Save** - Automatically format code when saving
- **ESLint Auto-fix** - Automatically fix linting issues
- **Tailwind CSS** - Proper file associations and IntelliSense
- **Emmet** - HTML/CSS abbreviations in TypeScript/React files
- **Quick Suggestions** - Enhanced autocomplete in strings

## How to Use!!!

### **Prerequisites**
- **Docker Desktop** installed and running
- **VS Code** with the "Dev Containers" extension

### **Setup Steps**

1. **Open the project in VS Code**
   ```bash
   code /path/to/front-transcendence
   ```

2. **Reopen in Container**
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "Dev Containers: Reopen in Container"
   - Select it and wait for the container to build

3. **Automatic Setup**
   - The container will automatically install all dependencies
   - All VS Code extensions will be installed
   - Settings will be configured automatically

4. **Start Development**
   ```bash
   cd front-end
   npm run dev
   ```

## Container Features

### **Port Forwarding**
- **Port 5173** - Vite development server (primary)
- **Port 3000** - Alternative port if 5173 is occupied

### **Automatic Commands**
- **postCreateCommand** - Automatically runs `npm install` in the front-end directory
- **Dependencies** - All project dependencies are installed automatically

### **File System**
- **Volume Mounting** - Your local files are mounted into the container
- **Hot Reload** - Changes are reflected immediately
- **Persistent Storage** - Container state persists between restarts

## Development Workflow

### **Inside the Container**
```bash
# Navigate to frontend
cd front-end

# Start development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### **Container Won't Start**
```bash
# Check Docker is running
docker --version

# Restart Docker Desktop
# Then try reopening the container
```

### **Extensions Not Loading**
- Wait for the container to fully build
- Check the "Dev Containers" output panel
- Try reloading the window: `Ctrl+Shift+P` → "Developer: Reload Window"

### **Port Already in Use**
- The container automatically forwards ports
- If 5173 is occupied, Vite will use the next available port
- Check the terminal output for the actual port being used

### **Dependencies Issues**
```bash
# Inside the container, reinstall dependencies
cd front-end
rm -rf node_modules package-lock.json
npm install
```

## Benefits

### **Consistent Environment**
- Same Node.js version for all developers
- Identical VS Code setup
- No "works on my machine" issues

### **Zero Setup**
- No need to install Node.js, npm, or extensions
- Everything is pre-configured
- Just open and start coding

### **Isolated Development**
- No conflicts with system packages
- Clean environment for each project
- Easy to share and reproduce

### **Enhanced Productivity**
- All necessary extensions pre-installed
- Optimized settings for React/TypeScript development
- Full Tailwind CSS support out of the box
