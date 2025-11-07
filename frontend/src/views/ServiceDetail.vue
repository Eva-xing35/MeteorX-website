<template>
  <div class="service-detail-page">
    <NavBar />
    <div class="page-content">
      <div class="container">
        <div v-if="serviceDetail" class="detail-content">
          <div class="detail-header">
            <el-icon :size="48" :color="serviceDetail.color">
              <component :is="serviceDetail.icon" />
            </el-icon>
            <h1>{{ serviceDetail.title }}</h1>
            <p>{{ serviceDetail.desc }}</p>
          </div>

          <div class="detail-sections">
            <section class="detail-section">
              <h2>服务内容</h2>
              <div class="content-list">
                <div v-for="item in serviceDetail.services" :key="item" class="content-item">
                  {{ item }}
                </div>
              </div>
            </section>

            <section class="detail-section">
              <h2>技术栈</h2>
              <div class="tech-stack">
                <span v-for="tech in serviceDetail.techStack" :key="tech" class="tech-tag">
                  {{ tech }}
                </span>
              </div>
            </section>

            <section class="detail-section">
              <h2>交付标准</h2>
              <ul class="delivery-list">
                <li v-for="standard in serviceDetail.deliveryStandards" :key="standard">
                  {{ standard }}
                </li>
              </ul>
            </section>
          </div>

          <div class="detail-actions">
            <el-button type="primary" size="large" @click="openChat">获取报价</el-button>
            <el-button size="large" @click="$router.push('/contact')">联系咨询</el-button>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useChatStore } from '@/stores/chat'
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'
import { Iphone, Monitor, DataLine, Setting } from '@element-plus/icons-vue'

const route = useRoute()
const chatStore = useChatStore()

const serviceDetails = {
  miniprogram: {
    title: '小程序开发',
    desc: '专业的小程序开发服务，支持多平台适配',
    icon: 'Iphone',
    color: '#7B61FF',
    services: [
      '微信小程序开发',
      '支付宝小程序开发',
      '抖音小程序开发',
      '多端统一管理',
      '支付系统集成',
      '会员系统开发',
    ],
    techStack: ['Vue.js', 'uni-app', 'Taro', '原生开发'],
    deliveryStandards: [
      '完整的项目文档',
      '源代码交付',
      '测试报告',
      '部署上线支持',
      '1年免费维护',
    ],
  },
  app: {
    title: 'APP开发',
    desc: '原生及跨平台APP开发解决方案',
    icon: 'Monitor',
    color: '#FF5CA8',
    services: [
      'iOS原生开发',
      'Android原生开发',
      'React Native跨平台',
      'Flutter跨平台',
      '云服务集成',
      '第三方SDK集成',
    ],
    techStack: ['Swift', 'Kotlin', 'React Native', 'Flutter'],
    deliveryStandards: [
      'App Store上架',
      'Google Play上架',
      '完整测试',
      '性能优化',
      '安全加固',
    ],
  },
  website: {
    title: '官网开发',
    desc: '企业官网及营销型网站开发',
    icon: 'DataLine',
    color: '#7B61FF',
    services: [
      '响应式网站设计',
      'SEO优化',
      '内容管理系统',
      '电商平台开发',
      '数据统计分析',
      'CDN加速',
    ],
    techStack: ['Vue.js', 'React', 'Next.js', 'Node.js'],
    deliveryStandards: [
      '响应式适配',
      'SEO优化',
      '后台管理系统',
      '域名备案支持',
      'SSL证书配置',
    ],
  },
  system: {
    title: '企业系统',
    desc: '定制化企业管理系统开发',
    icon: 'Setting',
    color: '#FF5CA8',
    services: [
      'ERP系统开发',
      'CRM系统开发',
      'OA办公系统',
      '数据报表系统',
      '权限管理系统',
      '系统集成',
    ],
    techStack: ['Java', 'Spring Boot', 'Vue.js', 'PostgreSQL'],
    deliveryStandards: [
      '系统架构设计',
      '数据库设计',
      '接口文档',
      '部署方案',
      '培训支持',
    ],
  },
}

const serviceDetail = computed(() => {
  const type = route.params.type as string
  return serviceDetails[type as keyof typeof serviceDetails]
})

const openChat = () => {
  chatStore.openChat()
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.service-detail-page {
  padding-top: 70px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.detail-content {
  padding: $spacing-xxl 0;
}

.detail-header {
  text-align: center;
  margin-bottom: $spacing-xxl;

  h1 {
    font-size: 48px;
    margin: $spacing-md 0;
    background: linear-gradient(135deg, $primary-color 0%, $accent-color 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  p {
    font-size: 18px;
    color: #666;
  }
}

.detail-sections {
  margin-bottom: $spacing-xxl;
}

.detail-section {
  margin-bottom: $spacing-xl;

  h2 {
    font-size: 28px;
    margin-bottom: $spacing-lg;
    color: $text-color;
    position: relative;
    padding-bottom: $spacing-sm;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 60px;
      height: 3px;
      background: linear-gradient(90deg, $primary-color, $accent-color);
      border-radius: 2px;
    }
  }
}

.content-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.content-item {
  padding: $spacing-md;
  background: $bg-light;
  border-radius: $border-radius-md;
  text-align: center;
  color: $text-color;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
}

.tech-tag {
  padding: $spacing-xs $spacing-md;
  background: linear-gradient(135deg, $primary-color, $accent-color);
  color: white;
  border-radius: $border-radius-sm;
  font-size: 14px;
}

.delivery-list {
  list-style: none;
  padding-left: 0;

  li {
    padding: $spacing-sm 0;
    padding-left: $spacing-lg;
    position: relative;
    color: $text-color;

    &::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: $primary-color;
      font-weight: bold;
      font-size: 18px;
    }
  }
}

.detail-actions {
  text-align: center;
  display: flex;
  gap: $spacing-md;
  justify-content: center;

  @include mobile {
    flex-direction: column;
  }
}
</style>

