<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <img src="/logo.svg" alt="Meteor X" class="footer-logo-image" />
            <span>Meteor X</span>
          </div>
          <p class="footer-desc">
            专业软件外包公司，像流星一样快速响应您的需求，提供高效、可靠的定制开发服务。
          </p>
        </div>

        <div class="footer-section">
          <h3>业务范围</h3>
          <ul>
            <li><router-link to="/services/miniprogram">小程序开发</router-link></li>
            <li><router-link to="/services/app">APP开发</router-link></li>
            <li><router-link to="/services/website">官网开发</router-link></li>
            <li><router-link to="/services/system">企业系统</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h3>关于我们</h3>
          <ul>
            <li><router-link to="/about">公司介绍</router-link></li>
            <li><router-link to="/cases">案例展示</router-link></li>
            <li><router-link to="/contact">联系我们</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h3>联系方式</h3>
          <ul>
            <li>邮箱：contact@liuxing.tech</li>
            <li>电话：400-XXX-XXXX</li>
            <li>地址：北京市朝阳区XXX</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2024 Meteor X. 保留所有权利.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Star } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.footer {
  background: #1a1a1a; // 深黑色背景，确保在所有页面底部显示
  color: white;
  padding: $spacing-xxl 0 $spacing-lg;
  margin-top: $spacing-xxl; // 与内容区域的间距
  width: 100%;
  flex-shrink: 0; // 防止被压缩
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-xl;
  margin-bottom: $spacing-xl;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.footer-section {
  h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: $spacing-md;
    color: white;
  }

  ul {
    list-style: none;

    li {
      margin-bottom: $spacing-sm;
      color: rgba(255, 255, 255, 0.8);

      a {
        color: rgba(255, 255, 255, 0.8);
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover {
          color: $accent-color;
        }
      }
    }
  }
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: $spacing-md;
  color: white; // 页脚Logo使用白色

  .footer-logo-image {
    height: 32px;
    width: auto;
    filter: brightness(0) invert(1); // 转换为白色Logo
  }

  span {
    color: white;
    font-weight: 700;
  }
}

.footer-desc {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.8;
}

.footer-bottom {
  text-align: center;
  padding-top: $spacing-lg;
  margin-top: $spacing-xl;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
}
</style>

