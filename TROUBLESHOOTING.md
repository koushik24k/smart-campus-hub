# Troubleshooting Guide

## Issue: Blank/Dark Screen

### ✅ Fixed Issues:
1. **Removed external import map** - Was trying to load React from CDN
2. **Added TypeScript types** - Added @types/react and @types/react-dom
3. **Created missing components** - Toast.tsx and SkeletonLoader.tsx

### Current Status:
- ✅ Frontend running on http://localhost:3000
- ✅ Backend running on http://localhost:5000
- ✅ All dependencies installed
- ✅ TypeScript configured correctly
- ✅ React using local packages

## How to Verify It's Working:

### 1. Check Server Status
```bash
# Frontend should show:
VITE v6.4.1 ready in XXX ms
➜ Local: http://localhost:3000/

# Backend should show:
🚀 Backend server running on http://localhost:5000
```

### 2. Open Browser
Visit: **http://localhost:3000**

You should see:
- Animated gradient background
- "KLH Smart Campus Hub" title
- Navigation header
- Hero section with buttons

### 3. Check Browser Console (F12)
- Should have NO red errors
- May have some warnings (normal)

### 4. Test Features
- Click "Explore Features" button - should scroll down
- Click "Log In" - should open modal
- Navigate to different pages using hash routes:
  - http://localhost:3000#/events
  - http://localhost:3000#/clubs
  - http://localhost:3000#/feedback
  - http://localhost:3000#/lost-and-found

## Common Issues:

### Issue: Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port in vite.config.ts
```

### Issue: Module Not Found
```bash
# Reinstall dependencies
npm install
```

### Issue: TypeScript Errors
```bash
# Clear cache and restart
rm -rf node_modules
npm install
```

### Issue: White/Blank Screen
1. Check browser console for errors (F12 → Console)
2. Verify index.html has `<div id="root"></div>`
3. Check that index.tsx is mounting to root element
4. Ensure all components are exported correctly

### Issue: Backend Not Connecting
1. Verify backend is running: `curl http://localhost:5000/api/health`
2. Check .env has `VITE_API_BASE=http://localhost:5000`
3. Restart frontend after changing .env

## Files Modified:

1. **index.html** - Removed external import map
2. **package.json** - Added @types/react and @types/react-dom
3. **components/Toast.tsx** - Created component
4. **components/SkeletonLoader.tsx** - Created component
5. **.env** - Set VITE_API_BASE=http://localhost:5000

## Next Steps if Still Not Working:

1. **Hard refresh browser**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. **Clear browser cache**
3. **Check network tab** in browser DevTools
4. **Restart both servers**
5. **Check for JavaScript errors** in console

## Success Indicators:

✅ No errors in terminal  
✅ No errors in browser console  
✅ Page shows content (not blank)  
✅ Animations working  
✅ Navigation working  
✅ Can click buttons  

## Still Having Issues?

Check these files for errors:
- `App.tsx` - Main app component
- `index.tsx` - Entry point
- `contexts/AuthContext.tsx` - Auth provider
- `contexts/ToastContext.tsx` - Toast provider
- `components/Header.tsx` - Navigation header
- `components/Hero.tsx` - Hero section

All components should be properly exported and imported.
