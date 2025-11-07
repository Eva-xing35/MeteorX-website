<template>
  <div class="ai-chat-button-wrapper">
    <!-- 悬浮按钮 -->
    <transition name="bounce">
      <div v-if="!isOpen" class="chat-button" @click="openChat">
        <el-icon :size="24"><ChatDotRound /></el-icon>
        <span class="button-text">智能咨询</span>
        <div class="meteor-effect"></div>
      </div>
    </transition>

    <!-- 聊天窗口 -->
    <transition name="slide-up">
      <div v-if="isOpen" class="chat-window">
        <div class="chat-header">
          <div class="header-title">
            <el-icon :size="20"><Star /></el-icon>
            <span>Meteor X・AI报价助手</span>
          </div>
          <el-button text @click="closeChat">
            <el-icon :size="20"><Close /></el-icon>
          </el-button>
        </div>

        <div class="chat-messages" ref="messagesRef">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="['message', msg.role]"
          >
            <div class="message-content" v-html="formatMessage(msg.content)"></div>
            <div class="message-time">
              {{ formatTime(msg.timestamp) }}
            </div>
          </div>
          <div v-if="isLoading" class="message assistant">
            <div class="message-content loading">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <!-- 报价单预览 -->
        <div v-if="currentQuote" class="quote-preview">
          <div class="quote-header">
            <el-icon :size="18"><Document /></el-icon>
            <span>已生成报价单</span>
          </div>
          <div class="quote-content">
            <p><strong>项目名称：</strong>{{ currentQuote.projectName }}</p>
            <p><strong>版本：</strong>{{ getVersionText(currentQuote.version) }}</p>
            <p><strong>预估费用：</strong>¥{{ currentQuote.estimatedCost.toLocaleString() }}</p>
            <p><strong>交付周期：</strong>{{ currentQuote.deliveryDays }}天</p>
          </div>
          <div class="quote-actions">
            <el-button size="small" @click="downloadQuote">下载PDF</el-button>
            <el-button size="small" type="primary" @click="submitQuote">提交需求</el-button>
          </div>
        </div>

        <div class="chat-input">
          <el-input
            v-model="inputMessage"
            placeholder="请输入您的项目需求..."
            @keyup.enter="handleSend"
            :disabled="isLoading"
          >
            <template #append>
              <el-button @click="handleSend" :loading="isLoading">
                <el-icon><Promotion /></el-icon>
              </el-button>
            </template>
          </el-input>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useChatStore } from '@/stores/chat'
import { ChatDotRound, Close, Star, Document, Promotion } from '@element-plus/icons-vue'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const chatStore = useChatStore()
const { isOpen, messages, isLoading, currentQuote, openChat, closeChat, sendMessage } =
  chatStore

const inputMessage = ref('')
const messagesRef = ref<HTMLElement>()

// 监听消息变化，自动滚动到底部
watch(
  () => messages.length,
  () => {
    nextTick(() => {
      if (messagesRef.value) {
        messagesRef.value.scrollTop = messagesRef.value.scrollHeight
      }
    })
  }
)

const handleSend = () => {
  if (!inputMessage.value.trim() || isLoading) return
  const message = inputMessage.value.trim()
  inputMessage.value = ''
  sendMessage(message)
}

const formatMessage = (content: string) => {
  // 简单的Markdown转HTML（实际项目中可使用marked库）
  return content
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
}

const formatTime = (date: Date) => {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}小时前`
  return date.toLocaleDateString()
}

const getVersionText = (version: string) => {
  const map: Record<string, string> = {
    basic: '基础版',
    standard: '标准版',
    custom: '定制版',
  }
  return map[version] || version
}

const downloadQuote = async () => {
  if (!currentQuote) return

  try {
    // 生成PDF（简化版，实际应调用后端API）
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('Meteor X - 项目报价单', 20, 20)
    doc.setFontSize(12)
    doc.text(`项目名称：${currentQuote.projectName}`, 20, 40)
    doc.text(`版本：${getVersionText(currentQuote.version)}`, 20, 50)
    doc.text(`预估费用：¥${currentQuote.estimatedCost.toLocaleString()}`, 20, 60)
    doc.text(`交付周期：${currentQuote.deliveryDays}天`, 20, 70)
    doc.save(`报价单-${currentQuote.projectName}.pdf`)
  } catch (error) {
    console.error('下载失败:', error)
  }
}

const submitQuote = () => {
  // 跳转到联系表单页，并携带报价单信息
  window.location.href = `/contact?quoteId=${currentQuote?.id}`
}
</script>

<style lang="scss" scoped>
// 导入变量和混入
@import '@/styles/main.scss';

// 或者直接定义变量（如果导入有问题）
$primary-color: #7b61ff;
$accent-color: #ff5ca8;
$text-color: #333333;
$bg-light: #f5f5f5;
$spacing-xs: 8px;
$spacing-sm: 16px;
$spacing-md: 24px;
$spacing-lg: 32px;
$border-radius-md: 8px;
$border-radius-lg: 12px;
$shadow-md: 0 4px 16px rgba(0, 0, 0, 0.12);
$shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.16);

@mixin mobile {
  @media (max-width: 768px) {
    @content;
  }
}
.ai-chat-button-wrapper {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
}

.chat-button {
  width: 120px;
  height: 56px;
  background: linear-gradient(135deg, $primary-color 0%, lighten($primary-color, 10%) 100%);
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: white;
  cursor: pointer;
  box-shadow: $shadow-md;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-lg;

    .meteor-effect {
      animation: meteor-trail 1.5s infinite;
    }
  }

  .button-text {
    font-size: 14px;
    font-weight: 500;
  }

  .meteor-effect {
    position: absolute;
    width: 2px;
    height: 30px;
    background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.6), transparent);
    top: -15px;
    left: 50%;
    transform: translateX(-50%);
    opacity: 0;
  }
}

.chat-window {
  width: 400px;
  height: 600px;
  background: white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-lg;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @include mobile {
    width: calc(100vw - 32px);
    height: calc(100vh - 64px);
    max-height: 600px;
  }
}

.chat-header {
  background: linear-gradient(135deg, $primary-color 0%, lighten($primary-color, 10%) 100%);
  color: white;
  padding: $spacing-md;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .header-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
  }
}

.chat-messages {
  flex: 1;
  padding: $spacing-md;
  overflow-y: auto;
  background: $bg-light;
}

.message {
  margin-bottom: $spacing-md;

  &.user {
    .message-content {
      background: $primary-color;
      color: white;
      margin-left: auto;
      border-radius: $border-radius-md $border-radius-md 0 $border-radius-md;
    }
  }

  &.assistant {
    .message-content {
      background: white;
      color: $text-color;
      margin-right: auto;
      border-radius: $border-radius-md $border-radius-md $border-radius-md 0;
    }
  }

  .message-content {
    max-width: 80%;
    padding: $spacing-sm $spacing-md;
    word-wrap: break-word;

    &.loading {
      display: flex;
      gap: 4px;
      padding: $spacing-sm $spacing-md;

      span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: $primary-color;
        animation: bounce 1.4s infinite ease-in-out;

        &:nth-child(1) {
          animation-delay: -0.32s;
        }
        &:nth-child(2) {
          animation-delay: -0.16s;
        }
      }
    }
  }

  .message-time {
    font-size: 12px;
    color: #999;
    margin-top: 4px;
    text-align: right;

    .message.user & {
      text-align: right;
    }
    .message.assistant & {
      text-align: left;
    }
  }
}

.quote-preview {
  margin: $spacing-md;
  padding: $spacing-md;
  background: white;
  border-radius: $border-radius-md;
  border: 2px solid $primary-color;

  .quote-header {
    display: flex;
    align-items: center;
    gap: 8px;
    color: $primary-color;
    font-weight: 500;
    margin-bottom: $spacing-sm;
  }

  .quote-content {
    font-size: 14px;
    line-height: 1.8;
    margin-bottom: $spacing-md;

    p {
      margin: 4px 0;
    }
  }

  .quote-actions {
    display: flex;
    gap: $spacing-sm;
  }
}

.chat-input {
  padding: $spacing-md;
  background: white;
  border-top: 1px solid #eee;
}

@keyframes bounce {
  0%,
  80%,
  100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

// 过渡动画
.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}

@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}
.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>

