<template>
  <nav class="navbar navbar-expand-lg bg-white shadow-sm">
    <div class="container-fluid ps-4 pe-4">
      <!-- Navbar brand -->
      <router-link to="/" class="navbar-brand fw-bold text-primary">HappyPost</router-link>

      <!-- Navbar collapse -->
      <div class="collapse navbar-collapse justify-content-center">
        <!-- Center navigation links -->    
        <ul class="nav nav-underline ps-5">
          <li class="nav-item">
            <router-link :to="{ name: 'Home' }" class="nav-link text-primary no-underline">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link :to="{ name: 'About' }" class="nav-link text-primary no-underline">About</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/service" class="nav-link text-primary no-underline">Services</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/contact" class="nav-link text-primary no-underline">Contact</router-link>
          </li>
        </ul>

        <!-- Right side: language + profile -->
        <ul class="navbar-nav ms-auto">
          <!-- Language dropdown -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle text-primary"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Language
            </a>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="#" @click.prevent="changeLang('en')">English</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="changeLang('kh')">Khmer</a></li>
            </ul>
          </li>

          <!-- Profile dropdown -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle text-primary"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Profile
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><router-link class="dropdown-item" to="/profile">Profile</router-link></li>
              <li><router-link class="dropdown-item" to="/settings">Settings</router-link></li>
              <li><hr class="dropdown-divider" /></li>
              <li><a class="dropdown-item" href="#" @click.prevent="logout">Logout</a></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  methods: {
    changeLang(lang) {
      console.log("Switch language to:", lang);
      // Add your language switching logic here
    },
    logout() {
      console.log("User logged out");
      // Add your logout logic here
    },
  },
};
</script>

<style>
.no-underline {
  text-decoration: none !important;
}
</style>
