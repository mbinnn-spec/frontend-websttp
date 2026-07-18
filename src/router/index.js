import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/auth/LoginView.vue'

import AdminDashboard from '../views/admin/DashboardView.vue'
import KelolaAkunView from '../views/admin/KelolaAkunView.vue'

import UserDashboard from '../views/user/DashboardView.vue'
import LppmDashboard from '../views/lppm/DashboardView.vue'
import SttDashboard from '../views/stt/DashboardView.vue'

const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/',
            redirect: '/login',
        },

        {
            path: '/login',
            name: 'login',
            component: LoginView,
        },

        {
            path: '/admin',
            name: 'admin.dashboard',
            component: AdminDashboard,
        },

        {
            path: '/admin/kelola-akun',
            name: 'admin.kelola-akun',
            component: KelolaAkunView,
        },

        {
            path: '/user',
            name: 'user.dashboard',
            component: UserDashboard,
        },

        {
            path: '/lppm',
            name: 'lppm.dashboard',
            component: LppmDashboard,
        },

        {
            path: '/stt',
            name: 'stt.dashboard',
            component: SttDashboard,
        },
    ],
})

export default router