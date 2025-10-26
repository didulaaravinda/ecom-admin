🛒 AdminJS eCommerce Dashboard

A secure, full-featured Admin Panel built with AdminJS, Express, and Sequelize for managing products, categories, users, and orders — with role-based access control and custom file uploads.

🚀 Features

✅ AdminJS Dashboard

Custom admin panel built with AdminJS v8

Visual dashboard showing system stats (Users, Orders, Revenue)

✅ Role-Based Access Control (RBAC)

Admins: Full access (Users, Settings, Orders, etc.)

Users: Restricted access (cannot edit/delete system data)

✅ Authentication & JWT

Secure login system with bcrypt password hashing

JSON Web Token for protected API routes

✅ Image Uploads

Integrated @adminjs/upload for product images

Local file storage with auto-generated upload paths

✅ Database Integration

Sequelize ORM with PostgreSQL

Models: User, Product, Category, Order, OrderItem, Setting

🧠 Tech Stack
Category	Technology
Backend	Node.js, Express
Admin Panel	AdminJS v8
ORM	Sequelize
Database	PostgreSQL
Authentication	JWT + bcrypt
File Uploads	@adminjs/upload + express-formidable
⚙️ Installation Guide
1️⃣ Clone the Repository
git clone https://github.com/didulaaravinda/ecom-admin.git
cd ecom-admin

2️⃣ Install Dependencies
npm install

3️⃣ Configure Environment

Create a .env file (or copy from .env.example)
and fill in your database credentials:

DB_NAME=ecomdb
DB_USER=postgres
DB_PASS=yourpassword
DB_HOST=localhost
PORT=3000
JWT_SECRET=supersecretjwt
ADMIN_COOKIE_SECRET=supersecretcookie

4️⃣ Initialize Database

Run:

npm run dbtest
node seedAdmin.js


This will sync the database and create a default Admin user.

🔑 Default Admin Login
Field	Value
Email	admin@example.com

Password	admin123

Login at:
👉 http://localhost:3000/admin

🧾 API Testing

Protected Routes:

GET /api/protected
GET /api/admin-only


Use Authorization: Bearer <your_token> in headers.

🖼️ Screenshots (add later)
Dashboard	Upload	Auth

	
	
🧑‍💻 Author

Didula Aravinda
📧 [Your Email Here]
🔗 https://github.com/didulaaravinda

📜 License

This project is open source under the MIT License.
