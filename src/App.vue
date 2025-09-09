<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>

<template>
  <nav>
    <RouterLink to="/trtc-sdk">TRTC SDK</RouterLink>
    <RouterLink to="/room-engine">Room Engine</RouterLink>
    <RouterLink to="/room-kit">Room Kit</RouterLink>
  </nav>
  <RouterView />
</template>

<style>
* {
  box-sizing: border-box;
}

html, body, #app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  text-align: center;
}

#app {
  display: flex;
  flex-direction: column;
}

nav {
  width: 100%;
  height: 2rem;
  line-height: 2rem;
  font-size: 16px;
  text-align: center;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}
</style>
