# AI Job Application Tracker & Kanban Board

A full-stack (MERN) application designed to streamline the job search process. This tool allows users to manage their job applications via a dynamic Kanban board and leverages **Google Gemini AI** to automatically parse job descriptions and generate tailored resume suggestions.

## 🚀 Key Features

* **AI-Powered Parsing:** Paste a raw job description, and Gemini AI extracts the Company, Role, and key requirements automatically.
* **Tailored Suggestions:** The AI provides high-impact resume bullet points tailored specifically to the job description provided.
* **Interactive Kanban Board:** Manage applications across five stages: *Applied, Interviewing, Under Review, Offered, and Rejected*.
* **Drag-and-Drop Workflow:** Seamlessly move job cards between columns with automatic database persistence.
* **Secure Authentication:** Full JWT-based login and registration system.
* **Responsive UI:** Built with Tailwind CSS and Shadcn/UI for a clean, professional aesthetic.

## 🛠️ Tech Stack

**Frontend:**
* React (Vite)
* Tailwind CSS & Shadcn/UI
* React Query (TanStack Query) for state management
* Lucide React (Icons)
* Hello-Pangea/DnD (Drag and Drop)

**Backend:**
* Node.js & Express
* MongoDB Atlas (Database)
* Google Gemini API (Generative AI)
* JWT (JSON Web Tokens) for security

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd job-tracker-ai
```

### 2. Backend Setup
Navigate to the server folder: cd server

Install dependencies: npm install

Create a .env file in the server root:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_google_gemini_api_key
```

Start the server: npm run dev

### 3. Frontend Setup
Navigate to the client folder: cd ../client

Install dependencies: npm install

Start the development server: npm run dev

🧠 AI Implementation
This project uses the @google/generative-ai SDK. The backend features a service layer that communicates with the Gemini 2.5 Flash model.
It uses structured prompting to ensure the AI returns data in a consistent format for the frontend to consume, reducing manual data entry for the user.
