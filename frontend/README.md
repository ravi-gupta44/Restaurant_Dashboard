# 🍽️ Restaurant Admin Dashboard

A full-stack restaurant management application built with **React**, **Node.js**, **Express**, and **MongoDB**.

## ✨ Features Implemented

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API design with proper error handling
- ✅ MongoDB schemas with validation and indexing
- ✅ Text search indexing for menu items
- ✅ Order management with auto-generated order numbers
- ✅ MongoDB aggregation pipeline for analytics
- ✅ Input validation using Joi
- ✅ CORS enabled for frontend communication

### Frontend (React 18)
- ✅ Beautiful custom CSS (no Tailwind)
- ✅ Responsive design for all screen sizes
- ✅ Custom `useDebounce` hook for search optimization
- ✅ Menu management with CRUD operations
- ✅ Order dashboard with filtering and pagination
- ✅ Optimistic UI updates for instant feedback
- ✅ Toast notifications for user feedback
- ✅ Loading states and error handling
- ✅ Modal forms for adding/editing items

### Advanced Features
- ✅ **Debounced Search** - 300ms delay to minimize API calls
- ✅ **Optimistic UI** - Instant updates with rollback on error
- ✅ **MongoDB Aggregation** - Top selling items analysis
- ✅ **Text Indexing** - Fast search on name and ingredients
- ✅ **Pagination** - Efficient data loading
- ✅ **Real-time Filtering** - Category and availability filters

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

---

## 📁 Project Structure

```
restaurant-dashboard/
├── backend/
│   ├── models/
│   │   ├── MenuItem.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── menuRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── MenuManagement.js
    │   │   ├── MenuForm.js
    │   │   ├── OrdersDashboard.js
    │   │   └── Toast.js
    │   ├── hooks/
    │   │   └── useDebounce.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── package.json
    └── .env
```

---

## 🛠️ Backend Setup

### Step 1: Create Backend Folder
```bash
mkdir restaurant-dashboard
cd restaurant-dashboard
mkdir backend
cd backend
```

### Step 2: Copy Files
Copy the following files to your `backend` folder:
- `package.json` (from `backend-package.json`)
- `.env` (from `backend-.env`)
- `server.js` (from `backend-server.js`)
- `seed.js` (from `backend-seed.js`)

Create folders and files:
```bash
mkdir models routes
```

**models/MenuItem.js** (from `backend-models-MenuItem.js`)
**models/Order.js** (from `backend-models-Order.js`)
**routes/menuRoutes.js** (from `backend-routes-menuRoutes.js`)
**routes/orderRoutes.js** (from `backend-routes-orderRoutes.js`)

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Configure Environment Variables
Edit `.env` file:
```env
MONGODB_URI=mongodb+srv://eatos:Ravigupta44@cluster0.pfkflpi.mongodb.net/restaurant-db?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### Step 5: Seed Database
```bash
npm run seed
```

### Step 6: Start Backend Server
```bash
npm start
```

Backend will run on **http://localhost:5000**

---

## 💻 Frontend Setup

### Step 1: Create Frontend Folder
```bash
cd ..
mkdir frontend
cd frontend
```

### Step 2: Copy Files
Copy the following files to your `frontend` folder:
- `package.json` (from `frontend-package.json`)
- `.env` (from `frontend-.env`)

Create folder structure:
```bash
mkdir public src
mkdir src/components src/hooks src/utils
```

**public/index.html** (from `frontend-public-index.html`)

**src files:**
- `src/index.js` (from `frontend-src-index.js`)
- `src/App.js` (from `frontend-src-App.js`)
- `src/App.css` (from `frontend-src-App.css`)
- `src/utils/api.js` (from `frontend-src-utils-api.js`)
- `src/hooks/useDebounce.js` (from `frontend-src-hooks-useDebounce.js`)
- `src/components/MenuManagement.js` (from `frontend-src-components-MenuManagement.js`)
- `src/components/MenuForm.js` (from `frontend-src-components-MenuForm.js`)
- `src/components/OrdersDashboard.js` (from `frontend-src-components-OrdersDashboard.js`)
- `src/components/Toast.js` (from `frontend-src-components-Toast.js`)

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Start Frontend
```bash
npm start
```

Frontend will run on **http://localhost:3000**

---

## 🔌 API Endpoints

### Menu Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Get all menu items |
| GET | `/api/menu/search?q=query` | Search menu items |
| GET | `/api/menu/:id` | Get single menu item |
| POST | `/api/menu` | Create menu item |
| PUT | `/api/menu/:id` | Update menu item |
| DELETE | `/api/menu/:id` | Delete menu item |
| PATCH | `/api/menu/:id/availability` | Toggle availability |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get single order |
| POST | `/api/orders` | Create order |
| PATCH | `/api/orders/:id/status` | Update order status |

---

## 📝 Sample API Requests

### Create Menu Item
```json
POST /api/menu
{
  "name": "Butter Chicken",
  "description": "Tender chicken in rich tomato-based curry",
  "category": "Main Course",
  "price": 399,
  "ingredients": ["Chicken", "Tomato", "Cream", "Butter", "Spices"],
  "isAvailable": true,
  "preparationTime": 35,
  "imageUrl": "https://example.com/image.jpg"
}
```

### Create Order
```json
POST /api/orders
{
  "items": [
    {
      "menuItem": "6507f1c8d4e3a1b2c3d4e5f6",
      "quantity": 2,
      "price": 399
    }
  ],
  "customerName": "Rahul Sharma",
  "tableNumber": 5
}
```

### Update Order Status
```json
PATCH /api/orders/:id/status
{
  "status": "Preparing"
}
```

---

## 🎨 UI Features

### Menu Management Page
- 🔍 **Search Bar** with 300ms debouncing
- 🏷️ **Category Filter** (Appetizer, Main Course, Dessert, Beverage)
- ✅ **Availability Filter** (Available/Unavailable)
- ➕ **Add New Item** button with modal form
- 📋 **Menu Cards** displaying:
  - Item image
  - Name, category, price
  - Description
  - Preparation time
  - Ingredients count
  - Availability badge
  - Edit, Delete, Toggle Availability buttons

### Orders Dashboard
- 📊 **Orders Table** with:
  - Order number
  - Customer name
  - Table number
  - Items count
  - Total amount
  - Status badge
  - Creation date
- 🔽 **Expandable Details** showing order items
- 🎚️ **Status Update** dropdown (Pending → Preparing → Ready → Delivered)
- 🔍 **Status Filter** for all order statuses
- 📄 **Pagination** (10 orders per page)

---

## 🎯 Technical Challenges Solved

### 1. Search with Debouncing ✅
- Custom `useDebounce` hook delays API calls by 300ms
- Reduces unnecessary server requests
- Shows loading indicator while searching
- Handles empty searches and special characters

### 2. MongoDB Aggregation ✅
- Implemented aggregation pipeline for top selling items
- Uses `$unwind`, `$group`, `$lookup`, `$sort`, `$limit`
- Joins Orders with MenuItems collection
- Calculates total quantity and revenue

### 3. Optimistic UI Updates ✅
- Immediately updates UI when toggling availability
- Makes API call in background
- Reverts changes if API fails
- Shows toast notification on success/error

---

## 🌈 Design Highlights

- **Beautiful Gradient Backgrounds**
- **Smooth Animations and Transitions**
- **Hover Effects on Cards and Buttons**
- **Color-coded Status Badges**
- **Responsive Grid Layout**
- **Modal Forms with Validation**
- **Toast Notifications**
- **Loading Spinners**
- **Empty States with Icons**

---

## 🚀 Deployment Instructions

### Backend Deployment (Render)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add environment variables:
   - `MONGODB_URI`
   - `PORT`
   - `NODE_ENV=production`
7. Deploy!

### Frontend Deployment (Netlify)
1. Push code to GitHub
2. Create new site on Netlify
3. Connect GitHub repository
4. Set build command: `npm run build`
5. Set publish directory: `build`
6. Add environment variable:
   - `REACT_APP_API_URL=https://your-backend.onrender.com`
7. Create `_redirects` file in `public` folder:
   ```
   /* /index.html 200
   ```
8. Deploy!

---



### Menu Management
![Menu Management](https://via.placeholder.com/800x400?text=Menu+Management+Page)

### Orders Dashboard
![Orders Dashboard](https://via.placeholder.com/800x400?text=Orders+Dashboard)

---

## 🧪 Testing

1. Start backend server
2. Run seed script to populate data
3. Start frontend
4. Test all features:
   - Add new menu item
   - Edit menu item
   - Delete menu item
   - Toggle availability (check optimistic update)
   - Search menu items (watch debouncing)
   - Filter by category and availability
   - View orders
   - Update order status
   - View order details
   - Test pagination

---

## 🎓 What I Learned

- RESTful API design principles
- MongoDB schema design and indexing
- Text search implementation
- Aggregation pipelines
- React hooks and custom hooks
- Debouncing technique
- Optimistic UI patterns
- Form validation
- Error handling
- Responsive CSS design
- State management in React

---

## 📦 Dependencies

### Backend
- express: ^4.18.2
- mongoose: ^7.5.0
- cors: ^2.8.5
- dotenv: ^16.3.1
- joi: ^17.10.0

### Frontend
- react: ^18.2.0
- react-dom: ^18.2.0
- react-router-dom: ^6.16.0
- axios: ^1.5.0

---

