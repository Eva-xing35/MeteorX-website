<template>
  <div class="about-page">
    <NavBar />
    <div class="page-content">
      <div class="page-header">
        <h1>关于我们</h1>
        <p>专业软件外包公司，像流星一样快速响应您的需求</p>
      </div>

      <div class="container">
        <section class="about-section">
          <h2>公司简介</h2>
          <p>
            Meteor X是一家专业的软件外包公司，致力于为客户提供高效、可靠的定制开发服务。我们以"快速响应、快速交付"为核心理念，像流星一样快速响应客户需求，提供小程序、APP、官网、企业系统等全方位的软件开发服务。
           </p>
          <p>
            公司拥有10+年经验的技术团队，精通主流技术栈，已为数百家企业提供优质服务。我们注重技术创新和用户体验，通过AI智能报价系统，快速为客户匹配最适合的解决方案。
          </p>
        </section>

        <section class="about-section">
          <h2>核心优势</h2>
          <div class="advantages-grid">
            <div v-for="advantage in advantages" :key="advantage.title" class="advantage-card card">
              <el-icon :size="40" color="#7B61FF">
                <component :is="advantage.icon" />
              </el-icon>
              <h3>{{ advantage.title }}</h3>
              <p>{{ advantage.desc }}</p>
            </div>
          </div>
        </section>

        <section class="about-section">
          <h2>团队介绍</h2>
          <div class="team-grid">
            <div v-for="member in team" :key="member.name" class="team-member card">
              <div class="member-avatar">{{ member.name[0] }}</div>
              <h3>{{ member.name }}</h3>
              <p class="member-role">{{ member.role }}</p>
              <p class="member-desc">{{ member.desc }}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'
import { Lightning, User, TrendCharts, Lock } from '@element-plus/icons-vue'

const advantages = [
  {
    title: '快速响应',
    desc: '24小时内响应需求，快速给出方案',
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
]

const team = [
  {
    name: '张总',
    role: '技术总监',
    desc: '15年软件开发经验，精通全栈开发',
  },
  {
    name: '李经理',
    role: '产品经理',
    desc: '10年产品设计经验，专注用户体验',
  },
  {
    name: '王工',
    role: '架构师',
    desc: '12年架构设计经验，擅长系统优化',
  },
]
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.about-page {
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

.about-section {
  padding: $spacing-xxl 0;

  h2 {
    font-size: 36px;
    margin-bottom: $spacing-xl;
    text-align: center;
    color: $text-color;
    position: relative;
    padding-bottom: $spacing-md;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 4px;
      background: linear-gradient(90deg, $primary-color, $accent-color);
      border-radius: 2px;
    }
  }

  p {
    font-size: 16px;
    line-height: 1.8;
    color: #666;
    margin-bottom: $spacing-md;
    text-align: center;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
  }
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

.advantage-card {
  text-align: center;

  .el-icon {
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

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-lg;

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.team-member {
  text-align: center;

  .member-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, $primary-color, $accent-color);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 700;
    margin: 0 auto $spacing-md;
  }

  h3 {
    font-size: 20px;
    margin-bottom: $spacing-xs;
    color: $text-color;
  }

  .member-role {
    color: $primary-color;
    font-weight: 500;
    margin-bottom: $spacing-sm;
  }

  .member-desc {
    color: #666;
    line-height: 1.6;
  }
}
</style>

