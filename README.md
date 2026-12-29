# Campus Lost and Found Portal

Full Stack Development (MT-2 Practical Examination) web application for reporting, browsing, searching, and managing lost and found items on campus.

**Repository:** `fsd3-mt2`  
**Tech Stack:** React.js (Vite), Node.js, Express.js, MongoDB, Mongoose
**Live URL Link:** https://fsd3-mt2-mhfb.onrender.com
---

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── constants/
│   │   │   └── options.js
│   │   ├── pages/
│   │   │   ├── BrowseItems.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   └── ReportItem.jsx
│   │   ├── services/
│   │   │   ├── dashboard.service.js
│   │   │   └── item.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── dashboard.controller.js
│   │   └── item.controller.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   ├── dashboard.routes.js
│   │   └── item.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Database Schema

- **Database:** `CampusLostFoundDB`
- **Collection:** `items`
- **Timestamps:** `createdAt` and `updatedAt` managed automatically (`timestamps: true`)

Fields:
- `itemName` (String, required)
- `description` (String, required)
- `reportType` (String, enum: `Lost`, `Found`)
- `category` (String, enum: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`)
- `location` (String, required)
- `reportDate` (Date, required)
- `studentName` (String, required)
- `rollNumber` (String, required)
- `contactEmail` (String, required)
- `status` (String, enum: `Open`, `Claimed`, `Returned`, default: `Open`)

---

## REST API Endpoints

### Items
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/items` | Create a new lost/found item report (status defaults to `Open`) |
| `GET` | `/api/items` | Get all item reports (supports `?search=`, `?reportType=`, `?category=`, `?status=`) |
| `GET` | `/api/items/:id` | Get full details of an item report |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dashboard` | Get total reports, lost, found, open, claimed, returned counts, category breakdown, and recent reports |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Service health check |

---

## Local Setup & Execution

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit backend/.env and add your MongoDB connection string (MONGODB_URI)
npm run dev
```
The API server starts on `http://localhost:5001` (port `5001` avoids macOS AirPlay Receiver on port `5000`).

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
The Vite dev server starts on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5001`.

### 3. Update Footer Name & Roll Number
Before submitting, update `STUDENT_INFO` in `frontend/src/constants/options.js` with your exact **Name** and **Roll Number** so they appear in the footer of all pages.

---

## Deployment Notes (Render)

- **Backend Web Service:** Root directory `backend`, build command `npm install`, start command `npm start`. Set env vars `MONGODB_URI`, `FRONTEND_URL` (your deployed frontend URL), and `PORT`.
- **Frontend Static Site:** Root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`. Set env var `VITE_API_URL` to your deployed backend URL (no trailing slash). Add a rewrite rule `/* -> /index.html` for React Router.
