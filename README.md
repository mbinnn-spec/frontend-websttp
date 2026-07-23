<div align="center">

# 🎓 STTP Frontend Web

### Modern Research Management System Interface

*Digitalizing research administration workflows at STT Pati*

[![Vue](https://img.shields.io/badge/Vue-3.x-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Pinia](https://img.shields.io/badge/Pinia-State%20Management-FFD859?style=for-the-badge&logo=pinia&logoColor=black)](https://pinia.vuejs.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Axios](https://img.shields.io/badge/Axios-HTTP%20Client-5A29E4?style=for-the-badge&logo=axios&logoColor=white)](https://axios-http.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#-license)

</div>

---

## 📖 About The Project

**STTP Frontend Web** is a modern frontend application built with **Vue 3** and **Vite** for the **STTP Research Management System**. It provides an intuitive, responsive, and efficient user interface to interact with the Laravel REST API backend.

This project streamlines the entire research proposal workflow at **STT Pati** — enabling users to manage proposals, budgets (RAB), supporting documents, research reports, and review processes through a clean, organized dashboard.

> 💡 Replacing manual, paper-based research administration with a fast, scalable, and user-friendly digital system.

---

## 📑 Table of Contents

- [About The Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Project Goal](#-project-goal)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Secure Authentication** | Robust login system powered by Laravel Sanctum |
| 🧑‍💼 **Role-Based Dashboard** | Personalized views based on user roles |
| 📄 **Proposal Management** | Create, update, and track research proposals |
| 💰 **RAB Management** | Manage research budget plans (Rencana Anggaran Biaya) |
| 📊 **Research Report Management** | Submit and monitor research reports |
| 📁 **File Upload Interface** | Seamless document & attachment handling |
| 👤 **Profile Management** | Manage personal account information |
| 📱 **Responsive UI** | Optimized experience across devices |
| 🔗 **REST API Integration** | Fully integrated with Laravel backend via Axios |
| 🧩 **Modern Component Architecture** | Modular, reusable, and maintainable components |

---

## 🏗 Tech Stack

<div align="center">

| Layer | Technology |
|---|---|
| **Framework** | Vue 3 (Composition API) |
| **Build Tool** | Vite |
| **Routing** | Vue Router |
| **State Management** | Pinia |
| **HTTP Client** | Axios |
| **UI Styling** | Bootstrap 5 |
| **Backend API** | Laravel 13 (REST API) |
| **Authentication** | Laravel Sanctum |

</div>

---

## 🧭 Architecture

The frontend communicates with a **Laravel 13 REST API** using **Axios**. Authentication is handled through **Laravel Sanctum**, application state is managed with **Pinia**, and page navigation is handled by **Vue Router**.

```
┌─────────────────────┐        Axios (HTTP)        ┌──────────────────────┐
│   Vue 3 + Vite SPA   │  ────────────────────────▶ │   Laravel 13 REST    │
│  (Pinia + Vue Router)│  ◀──────────────────────── │   API + Sanctum      │
└─────────────────────┘        JSON Response        └──────────────────────┘
```

The project follows a **modular folder structure** to improve scalability and long-term maintainability.

---

## 📂 Project Structure

```
sttp-frontend-web/
├── public/                # Static assets
├── src/
│   ├── assets/             # Images, fonts, global styles
│   ├── components/         # Reusable UI components
│   ├── layouts/             # App layout wrappers
│   ├── router/              # Vue Router configuration
│   ├── stores/               # Pinia stores (state management)
│   ├── services/             # Axios instances & API services
│   ├── views/                # Page-level components
│   ├── App.vue
│   └── main.js
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm / yarn / pnpm
- A running instance of the **STTP Laravel REST API backend**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/sttp-frontend-web.git

# 2. Move into the project directory
cd sttp-frontend-web

# 3. Install dependencies
npm install

# 4. Copy the environment file
cp .env.example .env

# 5. Configure your API base URL in .env
VITE_API_BASE_URL=http://localhost:8000/api

# 6. Run the development server
npm run dev
```

The app will be available at `http://localhost:5173` 🎉

---

## 🔑 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the Laravel REST API | `http://localhost:8000/api` |
| `VITE_APP_NAME` | Application display name | `STTP Research System` |

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |

---

## 🎯 Project Goal

> To provide a **fast, scalable, and user-friendly** interface for managing research administration digitally — replacing manual workflows with a modern, web-based system at **STT Pati**.

---

## 🤝 Contributing

Contributions are what make the open-source community amazing! Any contributions are **greatly appreciated**.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

Made with ❤️ for **STT Pati Research Management System**

</div>
