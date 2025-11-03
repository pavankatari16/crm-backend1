# Backend API

A simple CRM backend built using Node.js, Express, and MySQL with Sequelize ORM.

---

## 🚀 Features Implemented

| Feature | Endpoint | Method | Status |
|----------|-----------|--------|---------|
| User Registration | `/api/auth/register` | POST | ✅ |
| Enquiry Creation | `/api/enquiries` | POST | ✅ |
| Get All Enquiries | `/api/enquiries` | GET | ✅ |
| Claim Enquiry | `/api/enquiries/:id/claim` | PUT | ✅ |
| Counselor Dashboard | `/api/dashboard/:id` | GET | ✅ |

---

## ⚙️ Tech Stack

- Node.js  
- Express.js  
- MySQL  
- Sequelize ORM  
- JWT Authentication  
- dotenv for environment configuration  

---

## 🗂️ Environment Variables

Create a `.env` file in the project root:


