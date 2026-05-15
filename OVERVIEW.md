# Camplink: Student Marketplace 

**Camplink** is a secure, campus-based online platform designed for verified students to buy, sell, and trade items like textbooks, electronics, clothing, and other essentials. Built specifically for the student economy in Zambia (UNZA, CBU and many more), the platform ensures a safe trading environment , admin led  system.

---

##  Project Overview
The Student Marketplace is a localized solution to the challenges students face when trading on campus. By prioritizing a **Waterfall Development Methodology**, the project ensures that each phase—from requirement gathering to deployment—is completed with precision, with a heavy emphasis on building the **Admin System** as the first priority.

## Architecture & Tech Stack
- **Frontend**: React + Vite (Fast, modern UI)
- **Backend**: Node.js + Express (Robust API management)
- **Database**: PostgreSQL via **Supabase**
- **Authentication**: **Supabase Auth** with custom 2FA for Admins
- **Payments**: **Flutterwave** Integration
- **Domain**: [camplink.com](https://camplink.com)
- **Hosting**: Vercel (Frontend) & AWS (Backend)

---

## Waterfall Development Plan

### Phase 1: Requirements & Analysis
* **Admin-First Logic**: Finalizing the manual database entry for the root admin and email-based 2FA logic.
* **Verification Strategy**: Defining criteria for "Fake Student Detection" .
* **Financial Framework**: Mapping Flutterwave hooks for holding funds during disputes.

### Phase 2: System Design
* **Database Schema**: Designing tables for Users (Roles: Admin, Moderator, Student), Listings (Status: Pending, Active, Rejected), and Transactions.
* **UI/UX Mockups**: Designing the Admin Dashboard focusing on "Live Monitoring" and "Listing Previews."

### Phase 3: Implementation (Admin-First Development)
1.  **Core Foundation**: Setup Supabase, Manual Admin creation, and 2FA Node.js Mailer.
2.  **Moderation Engine**: Build the `/admin-portal` for reviewing, approving, and rejecting listings.
3.  **Analytics & Monitoring**: Implement WebSockets for real-time tracking of online users and transactions.
4.  **Student Features**: Develop the public marketplace and student profile pages only after the Admin tools are secure.

### Phase 4: Integration & Testing
* **Security Audit**: Ensuring the `/admin-portal` is strictly protected by RBAC.
* **Flow Testing**: Simulating fake listings to verify the "Pending Approval" queue logic.

### Phase 5: Deployment
* Production launch on Vercel and AWS.
* Configuration of `camplink.com` DNS.

---

## Admin Permissions Matrix

| Admin Action             | Super Admin | Moderator |
| 
| Approve/Reject Listings | ✅           |        ✅ |
| Remove Live Listings    | ✅           |  ✅       |
| View User Data / IP Logs| ✅           | ✅        |
| Suspend Accounts        | ✅           |        ✅ |
| Permanent Bans          | ✅           |        ❌ |
| Financial Anal/ Refunds | ✅           |        ❌ |
| Create New Admin Accounts | ✅         |        ❌ |
| Access Server Logs       | ✅          |        ❌ |

---

## Team Roles
The project is developed as a solo endeavor by **Frank Banda**.
- **Frontend & UI**: [@FRANK-B-z](https://github.com/FRANK-B-z)
- **Backend & API**: [@FRANK-B-z](https://github.com/FRANK-B-z)
- **Security & Database**: [@FRANK-B-z](https://github.com/FRANK-B-z)
- **Documentation**: [@FRANK-B-z](https://github.com/FRANK-B-z)

---

##  License & Confidentiality
**Confidential — Solo Student Developer Edition 2026**
All rights reserved. This planning document and its implementation are the intellectual property of Frank Banda.

**client/ (React + Vite)**
 administrative and student views.  

src/

admin/ — Priority 1 Development.  

Dashboard.jsx — Real-time metrics and analytics cards.  

ModerationQueue.jsx — Interface for approving or rejecting listings.  

UserManagement.jsx — Tools for banning or verifying students.  

DisputeCenter.jsx — Resolution interface for transaction issues.  

components/ — Shared UI components like buttons, inputs, and layouts.  

hooks/ — Custom React hooks for data fetching and authentication.  

pages/ — Public-facing pages (Marketplace, Login, Profile).  

services/ — API call definitions using Axios or Fetch.  

App.jsx — Main routing logic including the /admin-portal protected route.  

main.jsx — Entry point.  



**server/ (Node.js + Express)**
The backend is hosted on AWS and manages the core logic and security.  

config/

supabase.js — Supabase client initialization.  

flutterwave.js — Payment gateway configuration.  

controllers/

adminController.js — Logic for listing approval, user bans, and logs.  

authController.js — Supabase Auth and admin 2FA email logic.  

listingController.js — CRUD operations for student marketplace items.  

paymentController.js — Flutterwave transaction and refund logic.  

middleware/

authMiddleware.js — Verifies tokens and checks for Admin/Moderator roles.  

errorMiddleware.js — Centralized error handling.  

routes/

adminRoutes.js — Routes for all administrative actions.  

studentRoutes.js — Routes for public marketplace interaction.  

utils/

mailer.js — Node.js utility for sending 2FA codes and notifications.  

logger.js — For logging all admin actions with timestamps.  

index.js — Server entry point and middleware configuration.  

database/ (PostgreSQL via Supabase)
schema.sql — Definitions for tables: users, listings, transactions, and admin_logs.  

seeds.sql — Initial data for manual admin creation and categories.  

root/
README.md — Project overview and Waterfall plan.  

.env — Environment variables for Supabase keys, Flutterwave secrets, and port settings.  

.gitignore.
