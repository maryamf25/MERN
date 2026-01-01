# Design Document
## InventoryPro - MERN Stack Inventory Management System

**Document Version:** 1.0  
**Date:** January 1, 2026  
**Project Name:** InventoryPro  
**Prepared By:** Development Team

---

## Table of Contents
1. [Introduction](#1-introduction)
2. [System Architecture](#2-system-architecture)
3. [Database Design](#3-database-design)
4. [API Design](#4-api-design)
5. [Frontend Design](#5-frontend-design)
6. [Component Design](#6-component-design)
7. [Security Design](#7-security-design)
8. [Deployment Architecture](#8-deployment-architecture)

---

## 1. Introduction

### 1.1 Purpose
This Design Document describes the technical design and architecture of the InventoryPro system. It provides detailed information about system components, data structures, APIs, and design patterns used in the implementation.

### 1.2 Scope
This document covers:
- High-level system architecture
- Database schema and relationships
- RESTful API specifications
- Frontend component hierarchy
- State management strategy
- Security implementation
- Deployment architecture

### 1.3 Design Goals
- **Modularity:** Loosely coupled components for easy maintenance
- **Scalability:** Ability to handle growing data and users
- **Maintainability:** Clean code with clear separation of concerns
- **Performance:** Fast response times and efficient data handling
- **Security:** Protection against common vulnerabilities
- **Usability:** Intuitive user interface and smooth user experience

---

## 2. System Architecture

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT TIER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              React Application (SPA)                 │   │
│  │                                                      │   │
│  │  ┌────────────┐  ┌──────────┐  ┌────────────────┐  │   │
│  │  │   Pages    │  │Components│  │  Services/API  │  │   │
│  │  │            │  │          │  │                │  │   │
│  │  │ Dashboard  │  │ Sidebar  │  │  Axios Client  │  │   │
│  │  │ Inventory  │  │ Modals   │  │                │  │   │
│  │  │ Reports    │  │ Tables   │  │                │  │   │
│  │  │ Suppliers  │  │ Forms    │  │                │  │   │
│  │  └────────────┘  └──────────┘  └────────────────┘  │   │
│  │                                                      │   │
│  │           Context API (State Management)            │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST (JSON)
                            │ Port: 5000
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      APPLICATION TIER                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          Node.js + Express.js Server                 │   │
│  │                                                      │   │
│  │  ┌────────────┐  ┌────────────┐  ┌──────────────┐  │   │
│  │  │   Routes   │  │Controllers │  │  Middleware  │  │   │
│  │  │            │  │            │  │              │  │   │
│  │  │ Inventory  │  │ Inventory  │  │    CORS      │  │   │
│  │  │ Supplier   │  │ Supplier   │  │  Error Hdlr  │  │   │
│  │  │            │  │            │  │  Validator   │  │   │
│  │  └────────────┘  └────────────┘  └──────────────┘  │   │
│  │                                                      │   │
│  │              Mongoose ODM (Models)                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ MongoDB Protocol
                            │ Port: 27017
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                         DATA TIER                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                MongoDB Database                      │   │
│  │                                                      │   │
│  │         ┌──────────────┐  ┌──────────────┐          │   │
│  │         │   Products   │  │   Suppliers  │          │   │
│  │         │  Collection  │  │  Collection  │          │   │
│  │         └──────────────┘  └──────────────┘          │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | React | 18+ | UI Library |
| | React Router | 6+ | Client-side routing |
| | Axios | Latest | HTTP client |
| | Tailwind CSS | 3+ | Styling framework |
| | Lucide React | Latest | Icon library |
| **Backend** | Node.js | 14+ | Runtime environment |
| | Express.js | 4+ | Web framework |
| | Mongoose | Latest | MongoDB ODM |
| **Database** | MongoDB | 4.0+ | NoSQL database |
| **Tools** | npm | Latest | Package manager |
| | dotenv | Latest | Environment config |
| | CORS | Latest | Cross-origin support |

### 2.3 Architectural Patterns

#### 2.3.1 Model-View-Controller (MVC)
- **Model:** MongoDB schemas defined with Mongoose
- **View:** React components
- **Controller:** Express route controllers

#### 2.3.2 RESTful Architecture
- Stateless client-server communication
- Resource-based URLs
- Standard HTTP methods (GET, POST, PUT, DELETE)
- JSON data format

#### 2.3.3 Component-Based Architecture (Frontend)
- Reusable React components
- Props for data flow
- Context API for global state
- Separation of concerns (UI vs. Logic)

---

## 3. Database Design

### 3.1 Database Schema

#### 3.1.1 Products Collection

```javascript
{
  _id: ObjectId,                    // Auto-generated MongoDB ID
  name: String,                     // Product name (required)
  sku: String,                      // Stock Keeping Unit (required, unique)
  category: String,                 // Product category (required)
  price: Number,                    // Unit price (required)
  quantity: Number,                 // Current stock quantity (required)
  minStock: Number,                 // Minimum stock threshold (default: 5)
  supplier: ObjectId,               // Reference to Supplier (optional)
  createdAt: Date,                  // Auto-generated timestamp
  updatedAt: Date                   // Auto-updated timestamp
}
```

**Indexes:**
- `sku`: Unique index for fast lookup and uniqueness enforcement
- `category`: Index for filtering
- `name`: Text index for search functionality

**Validations:**
- name: Required, String, 3-100 characters
- sku: Required, Unique, String, 3-50 characters
- category: Required, String
- price: Required, Number, > 0
- quantity: Required, Number, >= 0
- minStock: Number, >= 0, default 5
- supplier: ObjectId reference

#### 3.1.2 Suppliers Collection

```javascript
{
  _id: ObjectId,                    // Auto-generated MongoDB ID
  name: String,                     // Supplier name (required)
  email: String,                    // Contact email (optional)
  phone: String,                    // Contact phone (optional)
  address: String,                  // Physical address (optional)
  notes: String,                    // Additional notes (optional)
  createdAt: Date,                  // Auto-generated timestamp
  updatedAt: Date                   // Auto-updated timestamp
}
```

**Indexes:**
- `name`: Index for search and sorting
- `email`: Index for lookup

**Validations:**
- name: Required, String, 2-100 characters
- email: Optional, String, valid email format
- phone: Optional, String
- address: Optional, String
- notes: Optional, String

### 3.2 Entity-Relationship Diagram

```
┌─────────────────────────────┐
│        Suppliers            │
│─────────────────────────────│
│ _id (PK)                    │
│ name                        │
│ email                       │
│ phone                       │
│ address                     │
│ notes                       │
│ createdAt                   │
│ updatedAt                   │
└─────────────────────────────┘
              │
              │ 1
              │
              │ references
              │
              │ *
              ▼
┌─────────────────────────────┐
│        Products             │
│─────────────────────────────│
│ _id (PK)                    │
│ name                        │
│ sku (UNIQUE)                │
│ category                    │
│ price                       │
│ quantity                    │
│ minStock                    │
│ supplier (FK)               │
│ createdAt                   │
│ updatedAt                   │
└─────────────────────────────┘
```

**Relationship:**
- One Supplier can supply many Products (1:N)
- Each Product can have zero or one Supplier
- Relationship implemented via ObjectId reference

### 3.3 Data Access Patterns

#### 3.3.1 Common Queries

**Get all products:**
```javascript
db.products.find().sort({ createdAt: -1 })
```

**Get low stock products:**
```javascript
db.products.find({ $expr: { $lt: ["$quantity", "$minStock"] } })
```

**Search products by name or SKU:**
```javascript
db.products.find({ 
  $or: [
    { name: { $regex: searchTerm, $options: 'i' } },
    { sku: { $regex: searchTerm, $options: 'i' } }
  ]
})
```

**Get products by category:**
```javascript
db.products.find({ category: categoryName })
```

**Get product with supplier:**
```javascript
db.products.find({ _id: productId }).populate('supplier')
```

#### 3.3.2 Aggregation Queries

**Category distribution:**
```javascript
db.products.aggregate([
  { $group: { 
      _id: "$category", 
      count: { $sum: 1 },
      totalValue: { $sum: { $multiply: ["$price", "$quantity"] } }
    }
  },
  { $sort: { count: -1 } }
])
```

**Total inventory value:**
```javascript
db.products.aggregate([
  { $group: { 
      _id: null, 
      totalValue: { $sum: { $multiply: ["$price", "$quantity"] } }
    }
  }
])
```

### 3.4 Database Configuration

**Connection String:**
```
mongodb://localhost:27017/inventoryDB
```

**Connection Options:**
```javascript
{
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useCreateIndex: true
}
```

**Environment Variables:**
- `MONGO_URI`: Database connection string
- `DB_NAME`: Database name (inventoryDB)

---

## 4. API Design

### 4.1 API Architecture

**Base URL:** `http://localhost:5000/api`

**Content Type:** `application/json`

**Response Format:**
```javascript
// Success
{
  success: true,
  data: { /* resource data */ }
}

// Error
{
  success: false,
  message: "Error description"
}
```

### 4.2 Inventory API Endpoints

#### 4.2.1 GET /api/inventory
**Description:** Retrieve all products

**Request:**
```http
GET /api/inventory
Accept: application/json
```

**Query Parameters:**
- `category` (optional): Filter by category
- `search` (optional): Search by name or SKU
- `lowStock` (optional): Filter low stock items

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "sku": "LAP-001",
      "category": "Electronics",
      "price": 999.99,
      "quantity": 10,
      "minStock": 5,
      "supplier": "507f1f77bcf86cd799439012",
      "createdAt": "2026-01-01T00:00:00.000Z",
      "updatedAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Error fetching products"
}
```

#### 4.2.2 GET /api/inventory/:id
**Description:** Retrieve single product by ID

**Request:**
```http
GET /api/inventory/507f1f77bcf86cd799439011
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "sku": "LAP-001",
    "category": "Electronics",
    "price": 999.99,
    "quantity": 10,
    "minStock": 5,
    "supplier": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Tech Supplier Inc."
    }
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

#### 4.2.3 POST /api/inventory
**Description:** Create new product

**Request:**
```http
POST /api/inventory
Content-Type: application/json

{
  "name": "Wireless Mouse",
  "sku": "MOU-001",
  "category": "Electronics",
  "price": 29.99,
  "quantity": 50,
  "minStock": 10,
  "supplier": "507f1f77bcf86cd799439012"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Wireless Mouse",
    "sku": "MOU-001",
    "category": "Electronics",
    "price": 29.99,
    "quantity": 50,
    "minStock": 10,
    "supplier": "507f1f77bcf86cd799439012",
    "createdAt": "2026-01-01T10:00:00.000Z",
    "updatedAt": "2026-01-01T10:00:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "SKU already exists"
}
```

#### 4.2.4 PUT /api/inventory/:id
**Description:** Update existing product

**Request:**
```http
PUT /api/inventory/507f1f77bcf86cd799439013
Content-Type: application/json

{
  "quantity": 45,
  "price": 24.99
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Wireless Mouse",
    "sku": "MOU-001",
    "category": "Electronics",
    "price": 24.99,
    "quantity": 45,
    "minStock": 10,
    "updatedAt": "2026-01-01T11:00:00.000Z"
  }
}
```

#### 4.2.5 DELETE /api/inventory/:id
**Description:** Delete product

**Request:**
```http
DELETE /api/inventory/507f1f77bcf86cd799439013
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

### 4.3 Supplier API Endpoints

#### 4.3.1 GET /api/suppliers
**Description:** Retrieve all suppliers

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Tech Supplier Inc.",
      "email": "contact@techsupplier.com",
      "phone": "+1-555-0100",
      "address": "123 Tech Street, Silicon Valley, CA"
    }
  ]
}
```

#### 4.3.2 POST /api/suppliers
**Description:** Create new supplier

**Request:**
```json
{
  "name": "Office Supplies Co.",
  "email": "sales@officesupplies.com",
  "phone": "+1-555-0200",
  "address": "456 Office Ave, New York, NY",
  "notes": "Preferred supplier for stationery"
}
```

#### 4.3.3 PUT /api/suppliers/:id
**Description:** Update supplier

#### 4.3.4 DELETE /api/suppliers/:id
**Description:** Delete supplier

### 4.4 Error Handling

**HTTP Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request (validation error)
- 404: Not Found
- 500: Internal Server Error

**Error Response Structure:**
```javascript
{
  success: false,
  message: "Human-readable error message",
  error: "Technical error details" // Only in development
}
```

---

## 5. Frontend Design

### 5.1 Application Structure

```
client/src/
├── App.jsx                  # Main application component
├── index.js                 # Application entry point
├── index.css                # Global styles
│
├── components/              # Reusable components
│   ├── Layout.jsx          # Main layout wrapper
│   ├── Sidebar.jsx         # Navigation sidebar
│   ├── ProductModal.jsx    # Add/Edit product modal
│   ├── SupplierModal.jsx   # Add/Edit supplier modal
│   └── UIComponents.jsx    # Button, Card, Badge, etc.
│
├── pages/                   # Page components
│   ├── Dashboard.jsx       # Dashboard/Home page
│   ├── Inventory.jsx       # Product management page
│   ├── Suppliers.jsx       # Supplier management page
│   └── Reports.jsx         # Reports page
│
├── services/                # API integration
│   └── api.js              # Axios configuration
│
├── context/                 # State management
│   └── AppContext.jsx      # Global application state
│
├── hooks/                   # Custom React hooks
│   └── useProducts.js      # Product-related hooks
│
└── utils/                   # Utility functions
    └── helpers.js          # Helper functions
```

### 5.2 Routing Structure

```javascript
/ → Dashboard
/inventory → Inventory Management
/suppliers → Supplier Management
/reports → Reports & Analytics
```

**Router Configuration:**
```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Dashboard />} />
      <Route path="inventory" element={<Inventory />} />
      <Route path="suppliers" element={<Suppliers />} />
      <Route path="reports" element={<Reports />} />
    </Route>
  </Routes>
</BrowserRouter>
```

### 5.3 State Management

#### 5.3.1 Local State
- Component-specific state using `useState`
- Form inputs, modal visibility, loading states

#### 5.3.2 Global State (Context API)
- Products list
- Suppliers list
- Selected filters
- User preferences (future)

**Context Structure:**
```jsx
const AppContext = createContext({
  products: [],
  suppliers: [],
  loading: false,
  error: null,
  fetchProducts: () => {},
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {}
});
```

### 5.4 Data Flow

```
┌─────────────────────────────────────────────────────┐
│                   User Action                        │
│            (Click, Input, Submit)                    │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│              Event Handler                           │
│         (onClick, onChange, onSubmit)                │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│          API Service Call                            │
│      (axios.post, axios.get, etc.)                   │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│          Backend API Endpoint                        │
│       (Express Route → Controller)                   │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│          Database Operation                          │
│         (Mongoose Model Method)                      │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│          Response Processing                         │
│      (Update State, Show Message)                    │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│            UI Re-render                              │
│       (React Component Update)                       │
└─────────────────────────────────────────────────────┘
```

---

## 6. Component Design

### 6.1 Component Hierarchy

```
App
├── BrowserRouter
    └── Layout
        ├── Sidebar (Navigation)
        └── Outlet (Page Content)
            ├── Dashboard
            │   ├── MetricCard (×3)
            │   ├── CategoryBreakdown
            │   └── RecentActivity
            │
            ├── Inventory
            │   ├── SearchBar
            │   ├── FilterDropdown
            │   ├── AddButton
            │   ├── ProductTable
            │   │   └── ProductRow (×N)
            │   │       ├── Badge
            │   │       └── ActionButtons
            │   └── ProductModal
            │       └── ProductForm
            │
            ├── Suppliers
            │   ├── AddButton
            │   ├── SupplierTable
            │   │   └── SupplierRow (×N)
            │   └── SupplierModal
            │       └── SupplierForm
            │
            └── Reports
                ├── CategoryReport
                ├── StockLevelChart
                └── ValueSummary
```

### 6.2 Key Component Designs

#### 6.2.1 Layout Component

**Purpose:** Main application wrapper with navigation

**Props:** None

**State:**
- `sidebarOpen`: Boolean for mobile sidebar toggle

**Structure:**
```jsx
<div className="layout">
  <Sidebar />
  <main>
    <Outlet /> {/* Rendered page */}
  </main>
</div>
```

#### 6.2.2 Sidebar Component

**Purpose:** Navigation menu

**Props:** None

**Features:**
- Navigation links
- Active route highlighting
- Responsive (collapsible on mobile)

**Navigation Items:**
- Dashboard (Home icon)
- Inventory (Package icon)
- Suppliers (Truck icon)
- Reports (BarChart icon)

#### 6.2.3 ProductModal Component

**Purpose:** Add/Edit product form in modal dialog

**Props:**
- `isOpen`: Boolean
- `onClose`: Function
- `product`: Object (for edit mode)
- `onSave`: Function

**State:**
- Form fields (name, sku, category, price, quantity, minStock, supplier)
- Validation errors

**Validation:**
- Required fields
- Positive numbers for price/quantity
- Unique SKU (server-side)

#### 6.2.4 Dashboard Component

**Purpose:** Overview of inventory metrics

**State:**
- `metrics`: { totalProducts, totalValue, lowStockCount }
- `categoryData`: Array of category statistics
- `recentProducts`: Array of recently updated products

**Effects:**
- Fetch metrics on mount
- Auto-refresh every 60 seconds (optional)

#### 6.2.5 Inventory Component

**Purpose:** Product management interface

**State:**
- `products`: Array of products
- `filteredProducts`: Filtered/searched products
- `searchTerm`: String
- `selectedCategory`: String
- `isModalOpen`: Boolean
- `selectedProduct`: Object for editing

**Features:**
- Search by name/SKU
- Filter by category
- Add new product
- Edit existing product
- Delete product (with confirmation)
- Low stock badge display

### 6.3 Reusable UI Components

#### 6.3.1 Button Component
```jsx
<Button 
  variant="primary|secondary|danger" 
  size="sm|md|lg"
  onClick={handler}
>
  Click Me
</Button>
```

#### 6.3.2 Card Component
```jsx
<Card title="Card Title" className="custom-class">
  <CardContent>
    Content here
  </CardContent>
</Card>
```

#### 6.3.3 Badge Component
```jsx
<Badge variant="success|warning|danger|info">
  Status Text
</Badge>
```

#### 6.3.4 Modal Component
```jsx
<Modal isOpen={true} onClose={handleClose} title="Modal Title">
  <ModalBody>
    Content
  </ModalBody>
  <ModalFooter>
    <Button>Action</Button>
  </ModalFooter>
</Modal>
```

### 6.4 Styling Strategy

**Framework:** Tailwind CSS

**Approach:**
- Utility-first CSS classes
- Consistent spacing scale
- Responsive breakpoints
- Custom color palette

**Color Scheme:**
```css
Primary: Blue (#3B82F6)
Success: Green (#10B981)
Warning: Yellow (#F59E0B)
Danger: Red (#EF4444)
Gray Scale: #F3F4F6, #E5E7EB, #9CA3AF, #6B7280, #374151
```

**Spacing:** 4px base unit (Tailwind default)

**Typography:**
- Headings: Font-bold, various sizes
- Body: Font-normal, text-gray-700
- Small text: text-sm, text-gray-500

---

## 7. Security Design

### 7.1 Input Validation

#### 7.1.1 Client-Side Validation
- Form field validation before submission
- Type checking (number, string, email)
- Length restrictions
- Format validation (email, phone)

#### 7.1.2 Server-Side Validation
- Mongoose schema validation
- Custom validators for business rules
- Sanitization of user inputs
- Prevention of injection attacks

### 7.2 API Security

#### 7.2.1 CORS Configuration
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
```

#### 7.2.2 Rate Limiting (Future)
- Limit requests per IP
- Prevent brute force attacks

#### 7.2.3 Authentication (Future)
- JWT tokens
- Secure password hashing (bcrypt)
- Session management

### 7.3 Data Security

#### 7.3.1 Environment Variables
- Database credentials
- API keys
- Secret tokens
- Never commit .env to version control

#### 7.3.2 Database Security
- MongoDB authentication
- Connection string encryption
- Restricted user permissions

### 7.4 Error Handling Security
- No sensitive data in error messages
- Detailed errors only in development
- Generic messages in production
- Logging of security events

---

## 8. Deployment Architecture

### 8.1 Development Environment

```
Local Machine
├── Frontend: http://localhost:3000
├── Backend: http://localhost:5000
└── MongoDB: mongodb://localhost:27017
```

**Startup Process:**
1. Start MongoDB service
2. Start backend server: `npm start` in server/
3. Start frontend dev server: `npm start` in client/

### 8.2 Production Architecture (Recommended)

```
┌────────────────────────────────────────────────┐
│              Cloud Provider                     │
│  ┌──────────────────────────────────────────┐  │
│  │         Load Balancer / CDN               │  │
│  └─────────────────┬────────────────────────┘  │
│                    │                            │
│  ┌─────────────────┴────────────────────────┐  │
│  │      Frontend Hosting (Static)           │  │
│  │      (Vercel, Netlify, AWS S3)           │  │
│  └─────────────────┬────────────────────────┘  │
│                    │ API Calls                  │
│  ┌─────────────────┴────────────────────────┐  │
│  │      Backend Hosting (Node.js)           │  │
│  │      (Heroku, AWS EC2, DigitalOcean)     │  │
│  └─────────────────┬────────────────────────┘  │
│                    │                            │
│  ┌─────────────────┴────────────────────────┐  │
│  │      Database Hosting (MongoDB)          │  │
│  │      (MongoDB Atlas, AWS DocumentDB)     │  │
│  └──────────────────────────────────────────┘  │
└────────────────────────────────────────────────┘
```

### 8.3 Deployment Options

#### 8.3.1 Frontend Deployment
**Options:**
- Vercel (Recommended for React)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

**Build Process:**
```bash
cd client
npm run build
# Deploy dist/ folder
```

#### 8.3.2 Backend Deployment
**Options:**
- Heroku (Easy, good for MVP)
- AWS EC2 (More control)
- DigitalOcean Droplets
- Railway
- Render

**Environment Variables:**
- `NODE_ENV=production`
- `PORT=5000`
- `MONGO_URI=<production-connection-string>`

#### 8.3.3 Database Deployment
**Options:**
- MongoDB Atlas (Recommended, managed cloud)
- Self-hosted MongoDB on cloud VM
- AWS DocumentDB

**Configuration:**
- Enable authentication
- Configure IP whitelist
- Set up backups
- Monitor performance

### 8.4 CI/CD Pipeline (Future)

```
Code Push → GitHub
    │
    ▼
Git Hook Triggers
    │
    ▼
CI Service (GitHub Actions)
    │
    ├── Run Tests
    ├── Build Frontend
    ├── Build Backend
    └── Deploy if all pass
          │
          ▼
    Production Environment
```

### 8.5 Monitoring and Logging

**Tools (Future):**
- Application monitoring: New Relic, Datadog
- Error tracking: Sentry
- Log aggregation: LogRocket
- Uptime monitoring: Pingdom, UptimeRobot

**Metrics to Track:**
- API response times
- Error rates
- Database query performance
- User activity patterns
- System resource usage

---

## 9. Design Patterns Used

### 9.1 Backend Patterns

#### 9.1.1 MVC Pattern
- **Models:** Mongoose schemas
- **Views:** JSON responses
- **Controllers:** Business logic handlers

#### 9.1.2 Repository Pattern
- Database access abstracted through Mongoose models
- Controllers don't directly interact with database

#### 9.1.3 Middleware Pattern
- CORS middleware
- Error handling middleware
- Validation middleware (future)

### 9.2 Frontend Patterns

#### 9.2.1 Component Composition
- Small, reusable components
- Props for configuration
- Children for content injection

#### 9.2.2 Container/Presenter Pattern
- Smart components (containers): Data fetching, state management
- Dumb components (presenters): Pure UI rendering

#### 9.2.3 Custom Hooks Pattern
- Reusable stateful logic
- Separation of concerns
- Examples: `useProducts`, `useFetch`

#### 9.2.4 Provider Pattern
- Context API for global state
- Provider wraps app tree
- Consumers access shared state

---

## 10. Performance Optimization

### 10.1 Frontend Optimization

**Techniques:**
1. **Code Splitting:** Dynamic imports for routes
2. **Lazy Loading:** Load components on demand
3. **Memoization:** Use React.memo for expensive renders
4. **Virtual Scrolling:** For large product lists
5. **Debouncing:** Search input delay
6. **Image Optimization:** Compressed assets
7. **Bundle Size:** Tree shaking, minimize dependencies

### 10.2 Backend Optimization

**Techniques:**
1. **Database Indexing:** Indexes on frequently queried fields
2. **Query Optimization:** Efficient aggregations
3. **Caching:** Redis for frequently accessed data (future)
4. **Connection Pooling:** MongoDB connection management
5. **Compression:** gzip responses
6. **Pagination:** Limit large result sets

### 10.3 Database Optimization

**Strategies:**
1. **Proper Indexing:** sku, category, name
2. **Query Projection:** Select only needed fields
3. **Aggregation Pipeline:** Efficient calculations
4. **Connection Limits:** Pool size configuration
5. **Read Preferences:** Primary/secondary read distribution (replica sets)

---

## 11. Testing Strategy

### 11.1 Unit Testing
- Component testing with Jest and React Testing Library
- Controller function testing
- Model validation testing

### 11.2 Integration Testing
- API endpoint testing with Supertest
- Database integration tests
- Frontend-backend integration

### 11.3 E2E Testing
- User flow testing with Cypress/Playwright
- Critical paths: Add product, Edit product, Delete product

### 11.4 Manual Testing
- Cross-browser testing
- Responsive design testing
- User acceptance testing

---

## 12. Future Enhancements

### 12.1 Phase 2 Features
1. **User Authentication**
   - JWT-based auth
   - Role-based access control
   - User profile management

2. **Advanced Reporting**
   - Export to Excel/PDF
   - Custom date ranges
   - Trend analysis

3. **Email Notifications**
   - Low stock alerts
   - Order reminders
   - Weekly reports

### 12.2 Phase 3 Features
1. **Barcode Integration**
   - Barcode scanning
   - Label printing
   - QR code generation

2. **Multi-warehouse**
   - Location tracking
   - Transfer management
   - Location-specific reports

3. **Mobile App**
   - React Native app
   - Offline mode
   - Push notifications

### 12.3 Scalability Roadmap
1. **Microservices:** Split into inventory, user, notification services
2. **Message Queue:** RabbitMQ for async operations
3. **Caching Layer:** Redis for performance
4. **CDN:** Static asset delivery
5. **Load Balancing:** Multiple backend instances

---

## Appendix A: API Response Examples

### Success Response
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "sku": "LAP-001"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Product not found"
}
```

### List Response
```json
{
  "success": true,
  "data": [ /* array of items */ ],
  "count": 10,
  "page": 1,
  "totalPages": 5
}
```

---

## Appendix B: Code Style Guidelines

### JavaScript/React
- Use ES6+ features
- Functional components with hooks
- Descriptive variable names
- Comments for complex logic
- Consistent indentation (2 spaces)

### File Naming
- Components: PascalCase (ProductModal.jsx)
- Utilities: camelCase (helpers.js)
- Constants: UPPER_SNAKE_CASE

### Git Commit Messages
- Format: `type(scope): message`
- Types: feat, fix, docs, style, refactor, test
- Example: `feat(inventory): add low stock filter`

---

## Appendix C: Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/inventoryDB
JWT_SECRET=your_jwt_secret_key
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Appendix D: Change History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | January 1, 2026 | Initial Design Document | Development Team |

---

**End of Document**
