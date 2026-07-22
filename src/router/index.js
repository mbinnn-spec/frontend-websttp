import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

import LoginView from "../views/auth/LoginView.vue";

import AdminDashboard from "../views/admin/DashboardView.vue";
import KelolaAkunView from "../views/admin/KelolaAkunView.vue";

import UserDashboard from "../views/user/DashboardView.vue";
import LppmDashboard from "../views/lppm/DashboardView.vue";
import SttDashboard from "../views/stt/DashboardView.vue";

const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: "/",
            redirect: "/login",
        },

        {
            path: "/login",
            name: "login",
            component: LoginView,
            meta: {
                guest: true,
            },
        },

        {
            path: "/admin",
            name: "admin.dashboard",
            component: AdminDashboard,
            meta: {
                requiresAuth: true,
                role: "admin",
            },
        },

        {
            path: "/admin/kelola-akun",
            name: "admin.kelola-akun",
            component: KelolaAkunView,
            meta: {
                requiresAuth: true,
                role: "admin",
            },
        },

        {
            path: "/user",
            name: "user.dashboard",
            component: UserDashboard,
            meta: {
                requiresAuth: true,
                role: "user",
            },
        },

        {
            path: "/lppm",
            name: "lppm.dashboard",
            component: LppmDashboard,
            meta: {
                requiresAuth: true,
                role: "ketua_lppm",
            },
        },

        {
            path: "/stt",
            name: "stt.dashboard",
            component: SttDashboard,
            meta: {
                requiresAuth: true,
                role: "ketua_stt",
            },
        },
    ],
});

router.beforeEach((to, from, next) => {
    const auth = useAuthStore();

    // Halaman yang membutuhkan login
    if (to.meta.requiresAuth) {
        if (!auth.isAuthenticated) {
            return next({ name: "login" });
        }

        // Role tidak sesuai
        if (to.meta.role && auth.userRole !== to.meta.role) {
            switch (auth.userRole) {
                case "admin":
                    return next({ name: "admin.dashboard" });

                case "user":
                    return next({ name: "user.dashboard" });

                case "ketua_lppm":
                    return next({ name: "lppm.dashboard" });

                case "ketua_stt":
                    return next({ name: "stt.dashboard" });

                default:
                    return next({ name: "login" });
            }
        }
    }

    // Sudah login tapi membuka halaman login
    if (to.meta.guest && auth.isAuthenticated) {
        switch (auth.userRole) {
            case "admin":
                return next({ name: "admin.dashboard" });

            case "user":
                return next({ name: "user.dashboard" });

            case "ketua_lppm":
                return next({ name: "lppm.dashboard" });

            case "ketua_stt":
                return next({ name: "stt.dashboard" });

            default:
                return next();
        }
    }

    next();
});

export default router;