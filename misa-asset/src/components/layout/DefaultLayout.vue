<template>
  <div class="layout">
    <AppSidebar />

    <div class="main">
      <AppHeader />
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import AppHeader from "./Header.vue";
import AppSidebar from "./Sidebar.vue";
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh; 
  width: 100vw;
  overflow: hidden;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1;
  overflow: auto; 
  background: #f5f6fa;
  padding: 16px;
}
</style>
