<template>
  <div class="login-page">

    <!-- Background Blur -->
    <div class="bg-circle circle-1"></div>
    <div class="bg-circle circle-2"></div>
    <div class="bg-circle circle-3"></div>

    <div class="container">

      <div class="row min-vh-100 align-items-center">

        <!-- LEFT -->

        <div class="col-lg-6 left-section">

          <div class="hero">

            <img
              :src="logo"
              class="logo"
              alt="Logo STT"
            >

            <span class="badge-custom">
              STT RESEARCH PORTAL
            </span>

            <h1>
              Sistem Informasi
              <br>
              Penelitian &
              Pengabdian
            </h1>

            <p>
              Kelola proposal penelitian,
              pengabdian masyarakat,
              RAB, laporan,
              dan proses review
              dalam satu platform.
            </p>

            <div class="feature-list">

              <div class="feature">

                <i class="bi bi-file-earmark-text"></i>

                Proposal Penelitian

              </div>

              <div class="feature">

                <i class="bi bi-cash-stack"></i>

                Manajemen RAB

              </div>

              <div class="feature">

                <i class="bi bi-clipboard-check"></i>

                Review Proposal

              </div>

            </div>

          </div>

        </div>

        <!-- RIGHT -->

        <div
          class="col-lg-6 d-flex justify-content-center align-items-center"
        >

          <LoginCard />

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import LoginCard from "@/components/auth/LoginCard.vue";
import logo from "@/assets/images/logo-stt.png";
import "@/assets/css/login.css";
</script>

<style scoped>

.login-page{

    position:relative;

    overflow:hidden;

    min-height:100vh;

    background:
    linear-gradient(
    135deg,
    #eef4ff,
    #f8fbff);

}

/* ========================= */

.bg-circle{

position:absolute;

border-radius:50%;

filter:blur(120px);

opacity:.45;

}

/* ========================= */

.circle-1{

width:350px;

height:350px;

background:#2563EB;

left:-120px;

top:-120px;

}

/* ========================= */

.circle-2{

width:320px;

height:320px;

background:#39206E;

right:-80px;

top:180px;

}

/* ========================= */

.circle-3{

width:280px;

height:280px;

background:#60A5FA;

bottom:-100px;

left:35%;

}

/* ========================= */

.hero{

animation:fade .9s ease;

}

/* ========================= */

.logo{

width:110px;

margin-bottom:30px;

animation:float 4s ease infinite;

}

/* ========================= */

.badge-custom{

display:inline-block;

padding:8px 18px;

border-radius:30px;

background:white;

color:#2563EB;

font-weight:600;

margin-bottom:20px;

box-shadow:
0 10px 30px rgba(0,0,0,.05);

}

/* ========================= */

.hero h1{

font-size:52px;

font-weight:800;

line-height:1.2;

color:#1E293B;

margin-bottom:25px;

}

/* ========================= */

.hero p{

font-size:18px;

line-height:1.8;

color:#64748B;

max-width:500px;

margin-bottom:40px;

}

/* ========================= */

.feature-list{

display:flex;

flex-direction:column;

gap:18px;

}

/* ========================= */

.feature{

display:flex;

align-items:center;

gap:15px;

font-size:17px;

font-weight:600;

color:#334155;

}

/* ========================= */

.feature i{

width:46px;

height:46px;

border-radius:14px;

display:flex;

align-items:center;

justify-content:center;

background:white;

color:#2563EB;

font-size:20px;

box-shadow:
0 8px 25px rgba(0,0,0,.06);

}

/* ========================= */

@keyframes fade{

from{

opacity:0;

transform:translateY(35px);

}

to{

opacity:1;

transform:translateY(0);

}

}

/* ========================= */

@keyframes float{

0%{

transform:translateY(0);

}

50%{

transform:translateY(-8px);

}

100%{

transform:translateY(0);

}

}

/* ========================= */

@media(max-width:991px){

.left-section{

text-align:center;

margin-top:60px;

margin-bottom:60px;

}

.hero p{

margin:auto;

margin-bottom:40px;

}

.feature{

justify-content:center;

}

.hero h1{

font-size:38px;

}

}

</style>