<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="container">
      <div class="nav-content">
        <div class="logo" @click="$router.push('/')">
          <img src="/logo.svg" alt="Meteor X" class="logo-image" />
          <span class="logo-text">Meteor X</span>
        </div>

        <ul class="nav-menu" :class="{ active: menuOpen }">
          <li>
            <router-link to="/" @click="closeMenu">首页</router-link>
          </li>
          <li>
            <router-link to="/services" @click="closeMenu">业务范围</router-link>
          </li>
          <li>
            <router-link to="/cases" @click="closeMenu">案例展示</router-link>
          </li>
          <li>
            <router-link to="/about" @click="closeMenu">关于我们</router-link>
          </li>
          <li>
            <el-button type="primary" class="contact-btn" @click="goToContact">
              联系咨询
            </el-button>
          </li>
        </ul>

        <div class="mobile-menu-btn" @click="toggleMenu">
          <el-icon :size="24"><Menu /></el-icon>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Star, Menu } from '@element-plus/icons-vue'

const router = useRouter()
const isScrolled = ref(false)
const menuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

const closeMenu = () => {
  menuOpen.value = false
}

const goToContact = () => {
  router.push('/contact')
  closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 999;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  &.scrolled {
    box-shadow: $shadow-sm;
  }
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  color: $primary-color;
  font-size: 24px;
  font-weight: 700;

  .logo-image {
    height: 32px;
    width: auto;
    display: block;
  }

  .logo-text {
    background: linear-gradient(135deg, $primary-color 0%, $accent-color 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: $spacing-lg;
  list-style: none;

  li {
    a {
      color: $text-color;
      text-decoration: none;
      font-size: 16px;
      font-weight: 500;
      transition: color 0.3s ease;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, $primary-color, $accent-color);
        transition: width 0.3s ease;
      }

      &:hover,
      &.router-link-active {
        color: $primary-color;

        &::after {
          width: 100%;
        }
      }
    }
  }

  .contact-btn {
    margin-left: $spacing-md;
  }

  @include mobile {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: $spacing-lg;
    gap: $spacing-md;
    box-shadow: $shadow-md;
    transform: translateY(-100%);
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: none;

    &.active {
      transform: translateY(0);
      opacity: 1;
      pointer-events: all;
    }
  }
}

.mobile-menu-btn {
  display: none;
  cursor: pointer;
  color: $text-color;

  @include mobile {
    display: block;
  }
}
</style>

