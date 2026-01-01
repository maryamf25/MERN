# InventoryPro - Quick Setup Guide

## 🎯 Complete Setup Instructions

### Step 1: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (Free tier M0 is fine)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string (looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`)
7. Replace `<password>` with your database user password
8. Add `/inventory_db` at the end before the `?` 

Example: `mongodb+srv://myuser:mypass123@cluster0.xxxxx.mongodb.net/inventory_db?retryWrites=true&w=majority`

### Step 2: Backend Setup

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install express mongoose cors dotenv

# Create .env file
# Copy .env.example to .env
# Or create manually:
```

Create `server/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

### Step 3: Frontend Setup

```bash
# Navigate to client folder
cd client

# Install dependencies
npm install

# Install additional required packages
npm install axios lucide-react
```

### Step 4: Start the Application

**Terminal 1 - Backend:**
```bash
cd server
node server.js
```

You should see:
```
Server running on port 5000
MongoDB Connected: cluster0-xxxxx.mongodb.net
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Access the Application

Open your browser and go to: `http://localhost:5173`

## 📦 Package Installation Details

### Server Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.2",      // Web framework
    "mongoose": "^8.0.0",      // MongoDB ODM
    "cors": "^2.8.5",          // Cross-origin resource sharing
    "dotenv": "^16.3.1"        // Environment variables
  }
}
```

### Client Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.0",         // HTTP client
    "lucide-react": "^0.300.0" // Icon library
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32"
  }
}
```

## 🔍 Verify Installation

### Test Backend API

Open a new terminal and run:

```bash
# Get all products (should return empty array initially)
curl http://localhost:5000/api/inventory
```

Or use Postman/Thunder Client to test the endpoints.

### Test Frontend

1. Open browser to `http://localhost:5173`
2. You should see the InventoryPro dashboard
3. Click on "Inventory" in the sidebar
4. Click "Add Product" button
5. Fill in the form and submit

## ⚙️ Tailwind CSS Configuration

If Tailwind isn't working, ensure you have:

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**postcss.config.js:**
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

**src/index.css:** (First three lines)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 🚨 Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install` in the server directory

### Issue: "Cannot connect to MongoDB"
**Solutions:**
1. Check your MONGO_URI in `.env`
2. Ensure IP address is whitelisted in MongoDB Atlas (Network Access)
3. Verify database user credentials

### Issue: "CORS Error"
**Solution:** Ensure `cors()` is enabled in server.js and backend is running

### Issue: "Port 5000 already in use"
**Solutions:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

Or change the PORT in `.env` to 5001, 5002, etc.

### Issue: Frontend shows blank page
**Solutions:**
1. Check browser console for errors (F12)
2. Ensure backend is running
3. Check that API URL in `src/services/api.js` matches your backend URL

## 📝 Create Your First Product

Once both servers are running:

1. Go to `http://localhost:5173`
2. Click "Inventory" in sidebar
3. Click "Add Product"
4. Fill in:
   - Name: Laptop
   - SKU: LAP-001
   - Category: Electronics
   - Price: 999
   - Quantity: 50
   - Min Stock: 10
   - Supplier: TechSupply
5. Click "Add Product"
6. Product should appear in the table!

## 🎉 Success Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Server dependencies installed
- [ ] Client dependencies installed
- [ ] `.env` file created with correct MONGO_URI
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can see InventoryPro dashboard
- [ ] Can add a product
- [ ] Product appears in inventory list

## 📞 Getting Help

If you encounter issues:
1. Check the browser console (F12)
2. Check the backend terminal for errors
3. Verify all dependencies are installed
4. Ensure MongoDB connection string is correct
5. Check that both servers are running

## 🚀 Next Steps

After successful setup:
1. Explore the Dashboard page
2. Add multiple products
3. Test search functionality
4. View Reports page
5. Try editing and deleting products

---

**You're all set! Happy coding! 🎊**
