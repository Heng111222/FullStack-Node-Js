<template>
  <header style="font-family: 'battambang', system-ui;">
    <Header />
  </header>
  <main>
    <div class="row">
      <div class="col-md-12 text-center mt-4" style="font-family: 'battambang', system-ui;">
        <router-view />
      </div>
    </div>
  </main>
</template>

<script>
  import Header from './components/layouts/Header.vue';
  export default {
    components: { Header },
    setup() {

      return {};
    }
  }
</script>