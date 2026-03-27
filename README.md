📚 Library Management System

👩‍💻 Student Information

- Name: Richa Sharma
- Enrollment Number: EN22CS304053
- Course: B.Tech CSE (AI)
- University: Medi-Caps University

---

📌 Project Overview

The Library Management System is a full-stack web application developed to efficiently manage library operations such as book availability, issuing and returning books, membership management, and report generation.

The system provides role-based access for Admin and Users, ensuring secure and structured functionality.

---

🎯 Key Features

🔐 Authentication

- Admin Login
- User Login
- Password protection (hidden input)
- Role-based redirection

---

🏠 Dashboard

- Separate dashboards for Admin and User
- Easy navigation using menu links

---

🛠️ Maintenance Module (Admin Only)

- Add Membership
- Update Membership
- Add Book / Movie
- Update Book / Movie
- User Management

---

🔄 Transactions Module

- Check Book Availability
- Search Books by Name/Author
- Issue Book (with date validation)
- Return Book (auto-filled details)
- Fine Payment System

---

📊 Reports Module

- Master List of Books
- Master List of Movies
- Membership Details
- Active Issues
- Overdue Returns
- Issue Requests

---

🧠 Core Functionalities

✔ Book Issue Rules

- Issue date cannot be less than today
- Return date auto-set to 15 days
- Author auto-filled and non-editable

---

✔ Return Book Rules

- Serial number is mandatory
- Issue & return dates auto-filled
- Redirect to fine payment page

---

✔ Fine Calculation

- ₹10 per day for late return
- Fine must be paid before completing return

---

✔ Form Validations

- Mandatory fields enforcement
- Error messages on invalid input
- Radio & checkbox logic handling

---

🛠️ Tech Stack

Frontend:

- HTML
- CSS
- EJS (Embedded JavaScript Templates)

Backend:

- Node.js
- Express.js

Database:

- MongoDB (or JSON for basic implementation)

---

📁 Project Structure

library-management/
│
├── public/              # CSS & JS files
├── views/               # EJS templates
├── routes/              # Route handlers
├── models/              # Database schemas
├── app.js               # Main server file
└── package.json

---

⚙️ Installation & Setup

1. Clone the repository or download the project
2. Open terminal in project folder

npm install

3. Run the server

node app.js

4. Open in browser

http://localhost:3000

---

🔑 Default Login Credentials

👨‍💼 Admin

- Username: "adm"
- Password: "adm"

👨‍🎓 User

- Username: "user"
- Password: "user"

---

🚀 Future Enhancements

- Full MongoDB integration
- Advanced UI using Bootstrap
- JWT Authentication
- Email notifications
- Online deployment

---

📌 Conclusion

This project demonstrates a complete full-stack development approach, including:

- Backend logic implementation
- Frontend UI design
- Data validation
- Role-based access control

It reflects real-world application development suitable for academic submission and placement evaluation.

---

🙌 Acknowledgement

This project was developed as part of academic learning and practical implementation of full-stack web development concepts.

---

📧 Contact

For any queries or improvements, feel free to connect.

---
