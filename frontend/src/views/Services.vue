<template>
  <div class="services-page">
    <NavBar />
    <div class="page-content">
      <div class="page-header">
        <h1>业务范围</h1>
        <p>专业软件外包服务，覆盖全业务场景</p>
      </div>

      <div class="container">
        <div class="services-list">
          <div
            v-for="service in services"
            :key="service.type"
            class="service-item card"
            @click="$router.push(`/services/${service.type}`)"
          >
            <div class="service-header">
              <el-icon :size="40" :color="service.color">
                <component :is="service.icon" />
              </el-icon>
              <h2>{{ service.title }}</h2>
            </div>
            <p class="service-desc">{{ service.desc }}</p>
            <div class="service-features">
              <h3>核心功能</h3>
              <ul>
                <li v-for="feature in service.features" :key="feature">{{ feature }}</li>
              </ul>
            </div>
            <el-button type="primary" class="service-btn">了解详情</el-button>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'
import { Iphone, Monitor, DataLine, Setting } from '@element-plus/icons-vue'

const services = [
  {
    type: 'miniprogram',
    title: '小程序开发',
    desc: '微信、支付宝、抖音等多平台小程序定制开发，支持多端适配、支付集成、数据统计等功能',
    icon: 'Iphone',
    color: '#7B61FF',
    features: ['多端适配', '支付集成', '数据统计', '会员系统', '营销工具'],
  },
  {
    type: 'app',
    title: 'APP开发',
    desc: 'iOS、Android原生及跨平台APP开发，提供原生性能体验和跨平台解决方案',
    icon: 'Monitor',
    color: '#FF5CA8',
    features: ['原生性能', '跨平台', '云服务', '推送通知', '第三方集成'],
  },
  {
    type: 'website',
    title: '官网开发',
    desc: '企业官网、营销型网站、电商平台开发，支持响应式设计和SEO优化',
    icon: 'DataLine',
    color: '#7B61FF',
    features: ['响应式', 'SEO优化', '后台管理', '内容管理', '数据分析'],
  },
  {
    type: 'system',
    title: '企业系统',
    desc: 'ERP、CRM、OA等企业管理系统开发，支持定制化和系统集成',
    icon: 'Setting',
    color: '#FF5CA8',
    features: ['定制化', '数据安全', '系统集成', '权限管理', '报表分析'],
  },
]
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.services-page {
  padding-top: 70px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-header {
  text-align: center;
  padding: $spacing-xxl 0;
  background: linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%);

  h1 {
    font-size: 48px;
    margin-bottom: $spacing-md;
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

.services-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-xl;
  padding: $spacing-xxl 0;

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.service-item {
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
  }

  .service-header {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    margin-bottom: $spacing-md;

    h2 {
      font-size: 24px;
      color: $text-color;
    }
  }

  .service-desc {
    color: #666;
    line-height: 1.8;
    margin-bottom: $spacing-lg;
  }

  .service-features {
    margin-bottom: $spacing-lg;

    h3 {
      font-size: 16px;
      margin-bottom: $spacing-sm;
      color: $text-color;
    }

    ul {
      list-style: none;
      padding-left: 0;

      li {
        padding: $spacing-xs 0;
        color: #666;
        position: relative;
        padding-left: $spacing-md;

        &::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: $primary-color;
          font-weight: bold;
        }
      }
    }
  }

  .service-btn {
    width: 100%;
  }
}
</style>

