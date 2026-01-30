TVault — Smart Teacher ERP System
TVault is a professional ERP (Enterprise Resource Planning) solution designed for educators to manage their entire classroom ecosystem. Built with the MERN Stack, it integrates AI-powered OCR to eliminate manual data entry and Data Visualization to provide actionable insights into student performance.

Shutterstock

🚀 Key Features
AI-Powered OCR (Optical Character Recognition): Using Tesseract.js, teachers can scan physical attendance sheets or marksheets to automatically extract data, removing the need for tedious manual typing.

Dynamic Data Visualization: Integrated Chart.js dashboards that visualize:

Attendance Trends: Daily and monthly presence/absence heatmaps.

Submission Tracking: Real-time charts showing who has submitted assignments and who is pending.

Performance Analytics: Visual breakdown of marks and grades across the class.

Secure Authentication: User data is protected using JSON Web Tokens (JWT) for session management and Bcrypt for password hashing.

Complete Management Suite: Manage student profiles, classroom resources, and academic records from a centralized, responsive dashboard.

🛠️ Tech Stack
Frontend
Logic: JavaScript (ES6+)

Structure & Style: HTML5, CSS3, Tailwind CSS

UI Components: Material UI (MUI) for a clean, professional dashboard experience.

Backend
Server: Node.js & Express.js

Database: MongoDB (NoSQL) for flexible and scalable data storage.

Authentication: JWT (JSON Web Tokens) & Bcrypt.

Libraries & Engines
OCR: Tesseract.js (Client-side image processing).

Charts: Chart.js (Interactive data rendering).

📂 Project Structure
Plaintext
tvault/
├── backend/
│   ├── models/        # MongoDB Schemas (Student, Attendance, User)
│   ├── routes/        # API Endpoints (Auth, OCR, Analytics)
│   ├── middleware/    # JWT Verification & Bcrypt logic
│   └── server.js      # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/# MUI & Tailwind UI components
│   │   ├── pages/     # Dashboard, Login, OCR Scanner
│   │   └── utils/     # Chart.js configs & OCR logic
│   └── public/
└── README.md
⚙️ Installation & Setup
Clone the repository:

Bash
git clone https://github.com/your-username/tvault.git
Setup Backend:

Bash
cd backend
npm install
# Create a .env file with MONGODB_URI and JWT_SECRET
npm start
Setup Frontend:

Bash
cd frontend
npm install
npm start
📈 Future Enhancements
[ ] Automated PDF report generation for parents.

[ ] Multi-teacher department management.

[ ] Voice-to-text notes for quick remarks during class.
