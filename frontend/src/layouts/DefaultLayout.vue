<template>
  <div class="default-layout">
    <NavBar />
    <main class="main-content">
      <router-view />
    </main>
    <Footer />
    <AiChatButton />
  </div>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'
import AiChatButton from '@/components/AiChatButton.vue'
</script>

<style lang="scss" scoped>
.default-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding-top: 70px; // 导航栏高度
}
</style>

