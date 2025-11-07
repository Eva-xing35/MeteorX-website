<template>
  <div class="home">
    <NavBar />

    <!-- Banner轮播区域 -->
    <section class="banner">
      <el-carousel :interval="5000" height="600px" indicator-position="outside" arrow="hover">
        <el-carousel-item v-for="(slide, index) in bannerSlides" :key="index">
          <div class="banner-slide" :style="{ backgroundImage: `url(${slide.image})` }">
            <div class="banner-overlay"></div>
            <div class="container">
              <div class="banner-content">
                <h1 class="banner-title">
                  <span class="title-main">{{ slide.title }}</span>
                  <span class="title-sub">{{ slide.subtitle }}</span>
                </h1>
                <p class="banner-desc" v-html="slide.description"></p>
                <div class="banner-actions">
                  <el-button type="primary" size="large" class="btn-primary" @click="openChat">
                    <el-icon><Star /></el-icon>
                    获取AI报价
                  </el-button>
                  <el-button size="large" class="btn-secondary" @click="$router.push('/cases')">
                    查看案例
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <!-- 业务类型 -->
    <section class="services-section">
      <div class="container">
        <h2 class="section-title">业务范围</h2>
        <div class="services-grid">
          <div
            v-for="service in services"
            :key="service.type"
            class="service-card card"
            @click="$router.push(`/services/${service.type}`)"
          >
            <div class="service-icon">
              <el-icon :size="48" :color="service.color">
                <component :is="service.icon" />
              </el-icon>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.desc }}</p>
            <div class="service-features">
              <span v-for="feature in service.features" :key="feature" class="feature-tag">
                {{ feature }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 精选案例 -->
    <section class="cases-section">
      <div class="container">
        <h2 class="section-title">精选案例</h2>
        <div class="cases-carousel">
          <el-carousel :interval="5000" height="400px">
            <el-carousel-item v-for="(caseItem, index) in featuredCases" :key="index">
              <div class="case-slide">
                <div class="case-image">
                  <img :src="caseItem.image" :alt="caseItem.title" />
                </div>
                <div class="case-info">
                  <div class="case-category">{{ caseItem.category }}</div>
                  <h3>{{ caseItem.title }}</h3>
                  <p>{{ caseItem.desc }}</p>
                  <el-button type="primary" @click="$router.push(`/cases/${caseItem.id}`)">
                    查看详情
                  </el-button>
                </div>
              </div>
            </el-carousel-item>
          </el-carousel>
        </div>
        <div class="cases-actions">
          <el-button @click="$router.push('/cases')">查看更多案例</el-button>
        </div>
      </div>
    </section>

    <!-- 技术优势 -->
    <section class="advantages-section">
      <div class="container">
        <h2 class="section-title">技术优势</h2>
        <div class="advantages-grid">
          <div v-for="advantage in advantages" :key="advantage.title" class="advantage-item">
            <div class="advantage-icon">
              <el-icon :size="40" color="#7B61FF">
                <component :is="advantage.icon" />
              </el-icon>
            </div>
            <h3>{{ advantage.title }}</h3>
            <p>{{ advantage.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 客户评价 -->
    <section class="testimonials-section">
      <div class="container">
        <h2 class="section-title">客户评价</h2>
        <div class="testimonials-grid">
          <div v-for="testimonial in testimonials" :key="testimonial.name" class="testimonial-card card">
            <div class="testimonial-content">
              <el-icon :size="24" color="#FFD700"><StarFilled /></el-icon>
              <p>{{ testimonial.content }}</p>
            </div>
            <div class="testimonial-author">
              <div class="author-avatar">{{ testimonial.name[0] }}</div>
              <div class="author-info">
                <div class="author-name">{{ testimonial.name }}</div>
                <div class="author-company">{{ testimonial.company }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChatStore } from '@/stores/chat'
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'
import {
  Star,
  StarFilled,
  Iphone,
  Monitor,
  DataLine,
  Setting,
  Lightning,
  User,
  TrendCharts,
  Lock,
} from '@element-plus/icons-vue'

const router = useRouter()
const chatStore = useChatStore()

// Banner轮播图数据
const bannerSlides = ref([
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&h=1080&fit=crop',
    title: '快速响应・定制开发',
    subtitle: '像流星一样快速为您匹配方案',
    description: '专业软件外包服务，涵盖小程序、APP、官网、企业系统开发<br />技术实力雄厚，案例经验丰富，AI智能报价，快速交付',
  },
  {
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop',
    title: 'AI智能报价',
    subtitle: '一分钟生成专业报价方案',
    description: '基于AI技术，快速分析项目需求<br />智能匹配最优方案，透明报价，快速响应',
  },
  {
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1920&h=1080&fit=crop',
    title: '专业技术团队',
    subtitle: '10+年经验，服务数百家企业',
    description: '精通主流技术栈，丰富的项目经验<br />从需求分析到交付上线，全程专业服务',
  },
  {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&h=1080&fit=crop',
    title: '快速交付保障',
    subtitle: '高效开发，准时交付',
    description: '标准化开发流程，敏捷开发模式<br />严格把控项目进度，确保按时交付',
  },
])

const services = ref([
  {
    type: 'miniprogram',
    title: '小程序开发',
    desc: '微信、支付宝、抖音等多平台小程序定制开发',
    icon: 'Iphone',
    color: '#7B61FF',
    features: ['多端适配', '支付集成', '数据统计'],
  },
  {
    type: 'app',
    title: 'APP开发',
    desc: 'iOS、Android原生及跨平台APP开发',
    icon: 'Monitor',
    color: '#FF5CA8',
    features: ['原生性能', '跨平台', '云服务'],
  },
  {
    type: 'website',
    title: '官网开发',
    desc: '企业官网、营销型网站、电商平台',
    icon: 'DataLine',
    color: '#7B61FF',
    features: ['响应式', 'SEO优化', '后台管理'],
  },
  {
    type: 'system',
    title: '企业系统',
    desc: 'ERP、CRM、OA等企业管理系统开发',
    icon: 'Setting',
    color: '#FF5CA8',
    features: ['定制化', '数据安全', '系统集成'],
  },
])

const featuredCases = ref([
  {
    id: 1,
    title: '电商小程序',
    category: '小程序',
    desc: '为某知名品牌打造的电商小程序，集成支付、物流、会员系统，月GMV突破500万',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
  },
  {
    id: 2,
    title: '企业OA系统',
    category: '企业系统',
    desc: '为大型企业开发的OA办公系统，支持千人并发，提升办公效率30%',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop',
  },
  {
    id: 3,
    title: '品牌官网',
    category: '官网',
    desc: '现代化设计的企业官网，SEO优化后搜索排名提升至首页',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
  },
])

const advantages = ref([
  {
    title: '快速响应',
    desc: '像流星一样快速响应需求，24小时内给出方案',
    icon: 'Lightning',
  },
  {
    title: '技术团队',
    desc: '10+年经验的技术团队，精通主流技术栈',
    icon: 'User',
  },
  {
    title: '数据驱动',
    desc: '基于数据分析优化产品，持续提升用户体验',
    icon: 'TrendCharts',
  },
  {
    title: '安全可靠',
    desc: '严格的安全标准，保障数据安全和系统稳定',
    icon: 'Lock',
  },
])

const testimonials = ref([
  {
    name: '张总',
    company: 'XX科技有限公司',
    content: 'Meteor X团队响应速度非常快，从需求沟通到上线只用了2个月，效果超出预期！',
  },
  {
    name: '李经理',
    company: 'XX贸易公司',
    content: 'AI报价系统很智能，生成的方案很贴合我们的需求，节省了大量沟通时间。',
  },
  {
    name: '王总',
    company: 'XX制造企业',
    content: '企业系统开发质量很高，运行稳定，售后服务也很及时，值得推荐！',
  },
])

const openChat = () => {
  chatStore.openChat()
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.home {
  padding-top: 70px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.banner {
  position: relative;
  width: 100%;
  overflow: hidden;

  :deep(.el-carousel) {
    height: 600px;

    @include mobile {
      height: 500px;
    }
  }

  :deep(.el-carousel__item) {
    height: 100%;
  }

  :deep(.el-carousel__indicators) {
    bottom: 30px;
  }

  :deep(.el-carousel__button) {
    width: 40px;
    height: 4px;
    border-radius: 2px;
    background: rgba(255, 255, 255, 0.5);

    &.is-active {
      background: $primary-color;
    }
  }

  :deep(.el-carousel__arrow) {
    background: rgba(255, 255, 255, 0.8);
    color: $primary-color;
    width: 50px;
    height: 50px;
    border-radius: 50%;

    &:hover {
      background: rgba(255, 255, 255, 0.95);
    }
  }
}

.banner-slide {
  position: relative;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(123, 97, 255, 0.3) 0%, rgba(255, 102, 196, 0.3) 100%);
    z-index: 1;
  }
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 2;
}

.banner-content {
  position: relative;
  z-index: 3;
  text-align: center;
  padding: $spacing-xxl 0;
  color: white;
  max-width: 900px;
  margin: 0 auto;

  .banner-title {
    margin-bottom: $spacing-lg;
    animation: fadeInUp 0.8s ease-out;

    .title-main {
      display: block;
      font-size: 64px;
      font-weight: 700;
      color: white;
      text-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      margin-bottom: $spacing-sm;
      line-height: 1.2;

      @include tablet {
        font-size: 48px;
      }

      @include mobile {
        font-size: 36px;
      }
    }

    .title-sub {
      display: block;
      font-size: 28px;
      color: rgba(255, 255, 255, 0.95);
      font-weight: 400;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

      @include mobile {
        font-size: 20px;
      }
    }
  }

  .banner-desc {
    font-size: 20px;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.8;
    margin-bottom: $spacing-xl;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    animation: fadeInUp 0.8s ease-out 0.2s both;

    @include mobile {
      font-size: 16px;
    }
  }

  .banner-actions {
    display: flex;
    gap: $spacing-md;
    justify-content: center;
    animation: fadeInUp 0.8s ease-out 0.4s both;

    @include mobile {
      flex-direction: column;
      align-items: center;
    }

    .btn-primary {
      background: linear-gradient(135deg, $primary-color 0%, $accent-color 100%);
      border: none;
      padding: 16px 40px;
      font-size: 18px;
      font-weight: 600;
      box-shadow: 0 4px 16px rgba(123, 97, 255, 0.4);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(123, 97, 255, 0.5);
      }
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.9);
      color: $primary-color;
      border: 2px solid rgba(255, 255, 255, 0.9);
      padding: 16px 40px;
      font-size: 18px;
      font-weight: 600;

      &:hover {
        background: white;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
      }
    }
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.services-section,
.cases-section,
.advantages-section,
.testimonials-section {
  padding: $spacing-xxl 0;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-lg;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.service-card {
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    border-color: $primary-color;
  }

  .service-icon {
    margin-bottom: $spacing-md;
  }

  h3 {
    font-size: 20px;
    margin-bottom: $spacing-sm;
    color: $text-color;
  }

  p {
    color: #666;
    margin-bottom: $spacing-md;
    line-height: 1.6;
  }

  .service-features {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-xs;
    justify-content: center;

    .feature-tag {
      padding: 4px 12px;
      background: $bg-light;
      border-radius: $border-radius-sm;
      font-size: 12px;
      color: $primary-color;
    }
  }
}

.cases-carousel {
  margin-bottom: $spacing-lg;
}

.case-slide {
  display: flex;
  height: 100%;
  gap: $spacing-lg;

  @include mobile {
    flex-direction: column;
  }

  .case-image {
    flex: 1;
    border-radius: $border-radius-lg;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .case-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: $spacing-lg;

    .case-category {
      display: inline-block;
      padding: 4px 12px;
      background: $accent-color;
      color: white;
      border-radius: $border-radius-sm;
      font-size: 12px;
      margin-bottom: $spacing-md;
      width: fit-content;
    }

    h3 {
      font-size: 28px;
      margin-bottom: $spacing-md;
      color: $text-color;
    }

    p {
      color: #666;
      line-height: 1.8;
      margin-bottom: $spacing-lg;
    }
  }
}

.cases-actions {
  text-align: center;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-lg;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.advantage-item {
  text-align: center;

  .advantage-icon {
    margin-bottom: $spacing-md;
  }

  h3 {
    font-size: 20px;
    margin-bottom: $spacing-sm;
    color: $text-color;
  }

  p {
    color: #666;
    line-height: 1.6;
  }
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-lg;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.testimonial-card {
  .testimonial-content {
    margin-bottom: $spacing-md;

    p {
      line-height: 1.8;
      color: $text-color;
      margin-top: $spacing-sm;
    }
  }

  .testimonial-author {
    display: flex;
    align-items: center;
    gap: $spacing-sm;

    .author-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: linear-gradient(135deg, $primary-color, $accent-color);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
    }

    .author-info {
      .author-name {
        font-weight: 500;
        color: $text-color;
      }

      .author-company {
        font-size: 14px;
        color: #666;
      }
    }
  }
}
</style>

