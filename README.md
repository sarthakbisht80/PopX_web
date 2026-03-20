# 🚀 Authentication Frontend App

A simple and responsive **frontend-only authentication application** built using React. It includes Signup, Login, Home, and Account pages with state management and local storage persistence.

---

## 📌 Features

- 🔐 User Signup & Login (frontend-based)
- 🔄 State management using Context API  
- 💾 User data stored in LocalStorage  
- 🔗 Page navigation using React Router DOM  
- 🏠 Home page after login  
- 👤 Account/Profile page  
- 📱 Fully responsive UI  

---

## 🛠️ Tech Stack

- ⚛️ React  
- 🔀 React Router DOM  
- 🧠 Context API (Global State Management)  
- 💾 LocalStorage (Data Persistence)  
- 🎨 CSS3 (Flexbox, Grid, Media Queries)  

---
## 🔄 Application Flow

1. User lands on **Signup/Login page**  
2. On signup, user data is saved in **LocalStorage**  
3. On login, credentials are validated from LocalStorage  
4. User state is managed globally using **Context API**  
5. After login, user is redirected to the **Home page**  
6. User can access the **Account page**  

---

## 📱 Responsiveness

This application is fully responsive and works smoothly across all screen sizes:

- 📱 Mobile devices  
- 📲 Tablets  
- 💻 Desktops  

### Techniques used:
- CSS Flexbox & Grid  
- Media Queries  
- Responsive units (rem, %, vh, vw)  

---

## ▶️ How to Run Locally

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git

# Navigate to project folder
cd your-repo-name

# Install dependencies
npm install

# Start development server
npm start
