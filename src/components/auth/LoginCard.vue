<template>
  <div class="login-card">

    <div class="card-header-custom">

      <h2>Selamat Datang</h2>

      <p>
        Silakan masuk menggunakan akun Anda
      </p>

    </div>

    <!-- Alert -->
    <div
      v-if="errorMessage"
      class="alert alert-danger"
    >
      {{ errorMessage }}
    </div>

    <form @submit.prevent="login">

      <!-- Email -->
      <div class="form-group mb-4">

        <label>Email</label>

        <div class="input-wrapper">

          <i class="bi bi-envelope"></i>

          <input
            v-model="form.email"
            type="email"
            placeholder="Masukkan email"
            class="form-control"
          >

        </div>

      </div>

      <!-- Password -->

      <div class="form-group mb-4">

        <label>Password</label>

        <div class="input-wrapper">

          <i class="bi bi-lock"></i>

          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Masukkan password"
            class="form-control"
          >

          <button
            type="button"
            class="toggle-password"
            @click="showPassword=!showPassword"
          >

            <i
              :class="showPassword
              ? 'bi bi-eye-slash'
              : 'bi bi-eye'"
            ></i>

          </button>

        </div>

      </div>

      <div
        class="d-flex
        justify-content-between
        align-items-center
        mb-4"
      >

        <div class="form-check">

          <input
            class="form-check-input"
            id="remember"
            type="checkbox"
          >

          <label
            class="form-check-label"
            for="remember"
          >
            Ingat Saya
          </label>

        </div>

      </div>

      <button
        class="btn-login"
        :disabled="loading"
      >

        <span
          v-if="loading"
          class="spinner-border spinner-border-sm me-2"
        ></span>

        {{ loading ? "Memproses..." : "Masuk" }}

      </button>

    </form>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import api from "@/services/api";

const router = useRouter();
const auth = useAuthStore();

const loading = ref(false);

const showPassword = ref(false);

const errorMessage = ref("");

const form = ref({

    email:"",
    password:""

});

const login = async () => {
    if (!form.value.email || !form.value.password) {
        errorMessage.value = "Email dan password wajib diisi.";
        return;
    }

    loading.value = true;
    errorMessage.value = "";

    try {
        const response = await api.post("/login", {
            email: form.value.email,
            password: form.value.password
        });

        if (response.data && response.data.success) {
            const token = response.data.data.token;
            const user = response.data.data.user;
            
            auth.setAuth(token, user);

            // Redirect berdasarkan role
            switch (user.role) {
                case "admin":
                    await router.push({ name: "admin.dashboard" });
                    break;
                case "user":
                    await router.push({ name: "user.dashboard" });
                    break;
                case "ketua_lppm":
                    await router.push({ name: "lppm.dashboard" });
                    break;
                case "ketua_stt":
                    await router.push({ name: "stt.dashboard" });
                    break;
                default:
                    errorMessage.value = "Role user tidak dikenal.";
                    auth.clearAuth();
                    break;
            }
        } else {
            errorMessage.value = response.data?.message || "Login gagal.";
        }
    } catch (error) {
        console.error("Login error:", error);
        if (error.response && error.response.data) {
            errorMessage.value = error.response.data.message || "Email atau password salah.";
        } else {
            errorMessage.value = "Koneksi ke server gagal. Harap periksa apakah server backend sudah aktif.";
        }
    } finally {
        loading.value = false;
    }
};
</script>