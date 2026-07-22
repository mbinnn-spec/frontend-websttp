## Frontend Update (Vue) 18/7/2026

- Membuat project frontend menggunakan Vue 3 + Vite.
- Mengaktifkan Vue Router untuk navigasi halaman.
- Menambahkan Pinia sebagai state management.
- Menginstall Bootstrap 5 untuk framework UI.
- Menginstall Axios sebagai HTTP Client.
- Membuat struktur folder project agar lebih terorganisir:
  - views
  - services
  - router
  - stores
  - layouts
  - components
- Menyiapkan routing dasar:
  - Login
  - Dashboard Admin
  - Dashboard User
  - Dashboard Ketua LPPM
  - Dashboard Ketua STT
  - Kelola Akun
- Membuat konfigurasi Axios (`services/api.js`) dengan interceptor Bearer Token.
- Membuat Auth Store (`stores/auth.js`) menggunakan Pinia untuk menyimpan token dan data user.
- Menyiapkan struktur dasar dashboard untuk setiap role.


# 📜 LOG UPDATE - Backend Laravel

## 🚀 Project
**STTP Research Portal**
Sistem Informasi Penelitian & Pengabdian Masyarakat

---

# Update

## ✅ Authentication

- Login menggunakan Laravel Sanctum
- Logout
- Dashboard API
- Profile API
- Change Password API

---

## ✅ Middleware

- Authentication Middleware
- Role Middleware

---

## ✅ User Management (Admin)

- Menampilkan daftar user
- Menambahkan user
- Melihat detail user
- Mengubah data user
- Menghapus user
- Reset password user

---

## ✅ Proposal Module

- CRUD Proposal
- Validasi proposal
- Detail proposal

---

## ✅ Proposal Member

- CRUD Anggota Proposal

---

## ✅ Proposal RAB

- CRUD Rencana Anggaran Biaya (RAB)

---

## ✅ Proposal File

- Upload file proposal
- Update file proposal
- Hapus file proposal
- Download file

---

## ✅ Research Report

- CRUD Laporan Penelitian

---

## ✅ Review Module

- CRUD Review Proposal
- Reviewer otomatis menggunakan Auth::id()

---

## ✅ API Response

Semua endpoint telah menggunakan format response yang konsisten.

```json
{
    "success": true,
    "message": "Request berhasil",
    "data": {}
}
```

---

## ✅ Validation

- Request validation pada seluruh endpoint utama
- Error response JSON

---

## ✅ API Testing

Seluruh endpoint telah diuji menggunakan Postman.

- Login
- Logout
- Dashboard
- Profile
- Change Password
- User CRUD
- Proposal CRUD
- Proposal Member CRUD
- Proposal RAB CRUD
- Proposal File CRUD
- Research Report CRUD
- Review CRUD

---

## ✅ Security

- Laravel Sanctum Authentication
- Bearer Token
- Role Authorization
- Protected API Route

---

# Project Structure

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── Api/
│   │   │   ├── Admin/
│   │   │   ├── Proposal/
│   │   │   ├── AuthController.php
│   │   │   ├── DashboardController.php
│   │   │   └── ProfileController.php
│   │
│   ├── Middleware/
│   └── Requests/
```

---

# Status

## Backend Progress

██████████████████████░░░░░░

≈ 90%

---

# Next Step

- Frontend Vue Authentication
- Dashboard UI
- User Management UI
- Proposal UI
- Proposal Member UI
- Proposal RAB UI
- Proposal File UI
- Research Report UI
- Review UI

---

## Update
- 22 Juli 2026: Menyelesaikan backend Laravel dan mulai pengembangan frontend Vue.