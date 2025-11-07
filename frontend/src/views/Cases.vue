<template>
  <div class="cases-page">
    <NavBar />
    <div class="page-content">
      <div class="page-header">
        <h1>案例展示</h1>
        <p>精选项目案例，展示我们的技术实力</p>
      </div>

      <div class="container">
        <div class="cases-filters">
          <el-button
            v-for="category in categories"
            :key="category.value"
            :type="activeCategory === category.value ? 'primary' : ''"
            @click="activeCategory = category.value"
          >
            {{ category.label }}
          </el-button>
        </div>

        <div class="cases-grid">
          <div
            v-for="caseItem in filteredCases"
            :key="caseItem.id"
            class="case-card card"
            @click="$router.push(`/cases/${caseItem.id}`)"
          >
            <div class="case-image">
              <img :src="caseItem.image" :alt="caseItem.title" />
              <div class="case-category">{{ caseItem.category }}</div>
            </div>
            <div class="case-content">
              <h3>{{ caseItem.title }}</h3>
              <p>{{ caseItem.desc }}</p>
              <div class="case-tags">
                <span v-for="tag in caseItem.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'

const activeCategory = ref('all')

const categories = [
  { label: '全部', value: 'all' },
  { label: '小程序', value: 'miniprogram' },
  { label: 'APP', value: 'app' },
  { label: '官网', value: 'website' },
  { label: '企业系统', value: 'system' },
]

const cases = ref([
  {
    id: 1,
    title: '电商小程序',
    category: 'miniprogram',
    desc: '为某知名品牌打造的电商小程序，集成支付、物流、会员系统',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    tags: ['小程序', '电商', '支付'],
  },
  {
    id: 2,
    title: '企业OA系统',
    category: 'system',
    desc: '为大型企业开发的OA办公系统，支持千人并发',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
    tags: ['企业系统', 'OA', '管理'],
  },
  {
    id: 3,
    title: '品牌官网',
    category: 'website',
    desc: '现代化设计的企业官网，SEO优化后搜索排名提升',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
    tags: ['官网', '响应式', 'SEO'],
  },
  {
    id: 4,
    title: '社交APP',
    category: 'app',
    desc: '跨平台社交APP，支持iOS和Android双端',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
    tags: ['APP', '社交', '跨平台'],
  },
])

const filteredCases = computed(() => {
  if (activeCategory.value === 'all') {
    return cases.value
  }
  return cases.value.filter((item) => item.category === activeCategory.value)
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.cases-page {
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

.cases-filters {
  display: flex;
  gap: $spacing-md;
  justify-content: center;
  padding: $spacing-xl 0;
  flex-wrap: wrap;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-xl;
  padding-bottom: $spacing-xxl;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.case-card {
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-md;

    .case-image img {
      transform: scale(1.1);
    }
  }

  .case-image {
    position: relative;
    width: 100%;
    height: 240px;
    overflow: hidden;
    background: $bg-light;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .case-category {
      position: absolute;
      top: $spacing-md;
      right: $spacing-md;
      padding: 4px 12px;
      background: $accent-color;
      color: white;
      border-radius: $border-radius-sm;
      font-size: 12px;
    }
  }

  .case-content {
    padding: $spacing-lg;

    h3 {
      font-size: 20px;
      margin-bottom: $spacing-sm;
      color: $text-color;
    }

    p {
      color: #666;
      line-height: 1.6;
      margin-bottom: $spacing-md;
    }

    .case-tags {
      display: flex;
      flex-wrap: wrap;
      gap: $spacing-xs;

      .tag {
        padding: 4px 8px;
        background: $bg-light;
        border-radius: $border-radius-sm;
        font-size: 12px;
        color: $primary-color;
      }
    }
  }
}
</style>

