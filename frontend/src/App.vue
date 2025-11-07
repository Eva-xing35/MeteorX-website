<template>
  <div id="app">
    <router-view />
    <!-- AI客服悬浮按钮 -->
    <AiChatButton />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import AiChatButton from '@/components/AiChatButton.vue'

onMounted(() => {
  // 页面加载性能监控
  if (window.performance) {
    const perfData = window.performance.timing
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
    if (pageLoadTime > 3000) {
      console.warn('首屏加载时间超过3秒:', pageLoadTime + 'ms')
    }
  }
})
</script>

<style lang="scss">
#app {
  min-height: 100vh;
  background-color: #ffffff;
}
</style>

