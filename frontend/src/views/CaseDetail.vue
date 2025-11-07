<template>
  <div class="case-detail-page">
    <NavBar />
    <div class="page-content">
      <div class="container">
        <div v-if="caseDetail" class="detail-content">
          <div class="case-header">
            <div class="case-category">{{ caseDetail.category }}</div>
            <h1>{{ caseDetail.title }}</h1>
            <p class="case-subtitle">{{ caseDetail.subtitle }}</p>
          </div>

          <div class="case-image-main">
            <img :src="caseDetail.image" :alt="caseDetail.title" />
          </div>

          <div class="case-info">
            <div class="info-item">
              <h3>项目背景</h3>
              <p>{{ caseDetail.background }}</p>
            </div>

            <div class="info-item">
              <h3>技术栈</h3>
              <div class="tech-stack">
                <span v-for="tech in caseDetail.techStack" :key="tech" class="tech-tag">
                  {{ tech }}
                </span>
              </div>
            </div>

            <div class="info-item">
              <h3>核心功能</h3>
              <ul class="features-list">
                <li v-for="feature in caseDetail.features" :key="feature">{{ feature }}</li>
              </ul>
            </div>

            <div class="info-item">
              <h3>项目成果</h3>
              <div class="results">
                <div v-for="result in caseDetail.results" :key="result.label" class="result-item">
                  <div class="result-value">{{ result.value }}</div>
                  <div class="result-label">{{ result.label }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="case-actions">
            <el-button type="primary" size="large" @click="openChat">获取类似方案报价</el-button>
            <el-button size="large" @click="$router.push('/cases')">返回案例列表</el-button>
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

const route = useRoute()
const chatStore = useChatStore()

const caseDetails = {
  1: {
    title: '电商小程序',
    category: '小程序',
    subtitle: '为某知名品牌打造的电商小程序',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
    background:
      '客户需要一款功能完善的电商小程序，支持商品展示、下单、支付、物流跟踪等完整购物流程，同时需要会员系统和营销工具。',
    techStack: ['Vue.js', 'uni-app', '微信支付', '云开发'],
    features: [
      '商品展示与搜索',
      '购物车与订单管理',
      '微信支付集成',
      '物流跟踪',
      '会员系统',
      '优惠券与营销活动',
    ],
    results: [
      { label: '月GMV', value: '500万+' },
      { label: '用户数', value: '10万+' },
      { label: '交付周期', value: '2个月' },
    ],
  },
  2: {
    title: '企业OA系统',
    category: '企业系统',
    subtitle: '为大型企业开发的OA办公系统',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop',
    background:
      '客户需要一套完整的OA办公系统，支持流程审批、考勤管理、文档管理、通讯录等功能，需要支持千人并发。',
    techStack: ['Java', 'Spring Boot', 'Vue.js', 'PostgreSQL'],
    features: [
      '流程审批',
      '考勤管理',
      '文档管理',
      '通讯录',
      '消息通知',
      '数据报表',
    ],
    results: [
      { label: '并发用户', value: '1000+' },
      { label: '流程数', value: '50+' },
      { label: '交付周期', value: '3个月' },
    ],
  },
}

const caseDetail = computed(() => {
  const id = parseInt(route.params.id as string)
  return caseDetails[id as keyof typeof caseDetails]
})

const openChat = () => {
  chatStore.openChat()
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.case-detail-page {
  padding-top: 70px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.detail-content {
  padding: $spacing-xxl 0;
}

.case-header {
  text-align: center;
  margin-bottom: $spacing-xxl;

  .case-category {
    display: inline-block;
    padding: 6px 16px;
    background: $accent-color;
    color: white;
    border-radius: $border-radius-sm;
    font-size: 14px;
    margin-bottom: $spacing-md;
  }

  h1 {
    font-size: 48px;
    margin-bottom: $spacing-md;
    background: linear-gradient(135deg, $primary-color 0%, $accent-color 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .case-subtitle {
    font-size: 18px;
    color: #666;
  }
}

.case-image-main {
  width: 100%;
  height: 500px;
  border-radius: $border-radius-lg;
  overflow: hidden;
  margin-bottom: $spacing-xxl;
  background: $bg-light;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.case-info {
  margin-bottom: $spacing-xxl;
}

.info-item {
  margin-bottom: $spacing-xl;

  h3 {
    font-size: 24px;
    margin-bottom: $spacing-md;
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

  p {
    color: #666;
    line-height: 1.8;
    font-size: 16px;
  }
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

.features-list {
  list-style: none;
  padding-left: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-sm;

  @include mobile {
    grid-template-columns: 1fr;
  }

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

.results {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-lg;

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.result-item {
  text-align: center;
  padding: $spacing-lg;
  background: $bg-light;
  border-radius: $border-radius-md;

  .result-value {
    font-size: 32px;
    font-weight: 700;
    background: linear-gradient(135deg, $primary-color 0%, $accent-color 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: $spacing-xs;
  }

  .result-label {
    color: #666;
    font-size: 14px;
  }
}

.case-actions {
  text-align: center;
  display: flex;
  gap: $spacing-md;
  justify-content: center;

  @include mobile {
    flex-direction: column;
  }
}
</style>

