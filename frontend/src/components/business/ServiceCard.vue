<template>
  <div
    class="service-card"
    :class="{ 'is-hover': isHover }"
    @mouseenter="isHover = true"
    @mouseleave="isHover = false"
    @click="handleClick"
  >
    <div class="service-card-image">
      <img v-if="image" :src="image" :alt="title" />
      <div v-else class="service-card-icon">
        <el-icon :size="64" :color="color">
          <component :is="icon" />
        </el-icon>
      </div>
    </div>
    <div class="service-card-content">
      <h3 class="service-card-title">{{ title }}</h3>
      <p class="service-card-desc">{{ description }}</p>
      <div v-if="techTags && techTags.length > 0" class="service-card-tags">
        <el-tag
          v-for="(tag, index) in techTags"
          :key="index"
          :type="index % 2 === 0 ? 'primary' : 'info'"
          size="small"
          class="tech-tag"
        >
          {{ tag }}
        </el-tag>
      </div>
      <div v-if="priceRange" class="service-card-price">
        <span class="price-label">价格区间：</span>
        <span class="price-value">¥{{ formatPrice(priceRange.min) }} - ¥{{ formatPrice(priceRange.max) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Component } from 'vue'

interface Props {
  title: string
  description: string
  image?: string
  icon?: Component | string
  color?: string
  techTags?: string[]
  priceRange?: {
    min: number
    max: number
  }
  route?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: '#7B61FF',
  techTags: () => [],
})

const router = useRouter()
const isHover = ref(false)

const handleClick = () => {
  if (props.route) {
    router.push(props.route)
  }
}

const formatPrice = (price: number): string => {
  if (price >= 10000) {
    return (price / 10000).toFixed(1) + '万'
  }
  return price.toLocaleString()
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.service-card {
  background: $bg-white;
  border: 1px solid $border-light;
  border-radius: $border-radius-lg;
  padding: $spacing-xl;
  cursor: pointer;
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &:hover,
  &.is-hover {
    transform: translateY(-8px);
    border-color: $primary-color;
    box-shadow: $shadow-lg;
  }
}

.service-card-image {
  width: 100%;
  height: 200px;
  border-radius: $border-radius-md;
  overflow: hidden;
  margin-bottom: $spacing-md;
  background: $bg-light;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .service-card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  .service-card:hover & img {
    transform: scale(1.05);
  }
}

.service-card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.service-card-title {
  font-size: 24px;
  font-weight: 700;
  color: $text-color;
  margin-bottom: $spacing-sm;
  transition: color 0.3s ease;

  .service-card:hover & {
    color: $primary-color;
  }
}

.service-card-desc {
  font-size: 16px;
  color: $text-secondary;
  line-height: 1.6;
  margin-bottom: $spacing-md;
  flex: 1;
}

.service-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
  margin-bottom: $spacing-md;

  .tech-tag {
    border-radius: $border-radius-sm;
    font-size: 12px;
  }
}

.service-card-price {
  padding-top: $spacing-md;
  border-top: 1px solid $border-light;
  display: flex;
  align-items: center;
  gap: $spacing-xs;

  .price-label {
    font-size: 14px;
    color: $text-secondary;
  }

  .price-value {
    font-size: 18px;
    font-weight: 700;
    color: $accent-color;
  }
}
</style>

