# 🚀 Installation & Commands

## Quick Copy-Paste Commands

### Step 1️⃣ : Navigate to Project
```powershell
cd "e:\reacjs projcest calisthenics by gaurav ji"
```

### Step 2️⃣ : Install Dependencies
```bash
npm install
```

### Step 3️⃣ : Start Development
```bash
npm run dev
```

Then open: **http://localhost:3000**

---

## All Available Commands

### Development
```bash
npm run dev        # Start dev server (port 3000)
npm run preview    # Preview production build
```

### Production
```bash
npm run build      # Create optimized build
```

### Cleanup
```bash
rm -r node_modules
npm install        # Fresh install
```

---

## Troubleshooting Commands

### Clear Cache & Reinstall
```bashs
npm cache clean --force
rm -r node_modules
rm package-lock.json
npm install
npm run dev
```

### Check Node Version
```bash
node --version     # Should be v14 or higher
npm --version      # Should be v6 or higher
```

### Kill Port 3000 (if in use)
```powershell
# Windows PowerShell
Get-Process -Name node | Stop-Process

# Then restart
npm run dev
```

---

## File Locations for Quick Reference

```
Project Root:
e:\reacjs projcest calisthenics by gaurav ji\

Main Component:
src\App.jsx

Add Components Here:
src\components\

Global Styles:
src\styles\index.css

Configuration:
vite.config.js
tailwind.config.js
postcss.config.js
package.json
```

---

## Browser DevTools

Press **F12** to open developer tools:
- **Console Tab** - See errors/warnings
- **Elements Tab** - Inspect HTML
- **Network Tab** - Check API calls
- **Application Tab** - View storage

Install **React DevTools** extension for Chrome/Firefox

---

## VS Code Extensions (Recommended)

1. **Tailwind CSS IntelliSense** - CSS autocomplete
2. **ES7+ React/Redux Snippets** - Code snippets
3. **Prettier** - Code formatter
4. **ESLint** - Error detection
5. **Thunder Client** - API testing

---

## Environment Info

**System Requirements:**
- Node.js v14+ 
- npm v6+
- Modern web browser
- Text editor (VS Code recommended)

**Project Built With:**
- React 18.2.0
- Vite 4.4.9
- Tailwind CSS 3.3.3
- Tailwind CSS 3.3.3

---

## Performance Tips

1. Use `npm ci` instead of `npm install` in CI/CD
2. Enable code splitting for large components
3. Use React DevTools Profiler
4. Check bundle size with `npm run build`
5. Optimize images before adding

---

## Deployment Commands

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

---

## Git Commands

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
```

---

## Common Errors & Fixes

### "Port 3000 already in use"
```bash
# Change port in vite.config.js to 3001
npm run dev
```

### "Module not found"
```bash
npm install
npm run dev
```

### "Tailwind classes not working"
```bash
npm run dev
# (Auto rebuilds with Tailwind)
```

### "npm command not found"
```bash
# Reinstall Node.js from nodejs.org
# Or add npm to PATH
```

---

## Performance Monitoring

```bash
# Check build size
npm run build

# Analyze performance
npm install -D webpack-bundle-analyzer
```

---

## Useful npm Scripts (You can add to package.json)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext js,jsx",
    "format": "prettier --write src/**/*.{js,jsx,css}"
  }
}
```

---

## Environment Variables (Optional)

Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=CalisthenicsPro
```

Access in components:
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Final Checklist

- [ ] Node.js installed
- [ ] npm working
- [ ] Project folder accessible
- [ ] VS Code open
- [ ] Terminal ready
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Browser at localhost:3000
- [ ] App loaded successfully

---

## Support Commands

```bash
# Get npm help
npm help

# Get Vite version
npx vite --version

# Check Tailwind version
npm list tailwindcss

# List installed packages
npm list
```

---

## Ready to Start? 🚀

```bash
cd "e:\reacjs projcest calisthenics by gaurav ji" && npm install && npm run dev
```

**This single command will:**
1. Navigate to project
2. Install all dependencies
3. Start development server
4. Open at localhost:3000

---

**Happy Coding! 💪**

Need help? Check the README.md or QUICKSTART.md files!
