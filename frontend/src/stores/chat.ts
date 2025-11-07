import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ChatMessage, QuoteRequest } from '@/types/chat'

export const useChatStore = defineStore('chat', () => {
  const isOpen = ref(false)
  const messages = ref<ChatMessage[]>([])
  const isLoading = ref(false)
  const currentQuote = ref<QuoteRequest | null>(null)

  const openChat = () => {
    isOpen.value = true
    // 初始化欢迎消息
    if (messages.value.length === 0) {
      addMessage({
        role: 'assistant',
        content:
          '您好！我是Meteor X的AI报价助手，像流星一样快速为您匹配方案。\n\n我可以帮您：\n• 了解我们的业务范围（小程序/APP/官网/系统开发）\n• 根据您的需求自动生成报价单\n• 解答常见问题\n\n请告诉我您的项目需求，我会快速为您匹配最适合的方案！',
        timestamp: new Date(),
      })
    }
  }

  const closeChat = () => {
    isOpen.value = false
  }

  const addMessage = (message: ChatMessage) => {
    messages.value.push(message)
  }

  const sendMessage = async (content: string) => {
    // 添加用户消息
    addMessage({
      role: 'user',
      content,
      timestamp: new Date(),
    })

    isLoading.value = true

    try {
      // 调用后端API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: content,
          history: messages.value.slice(-10), // 只发送最近10条消息
        }),
      })

      const data = await response.json()

      // 添加AI回复
      addMessage({
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      })

      // 如果生成了报价单
      if (data.quote) {
        currentQuote.value = data.quote
      }
    } catch (error) {
      console.error('发送消息失败:', error)
      addMessage({
        role: 'assistant',
        content: '抱歉，服务暂时不可用，请稍后重试或直接联系我们的客户经理。',
        timestamp: new Date(),
      })
    } finally {
      isLoading.value = false
    }
  }

  const clearMessages = () => {
    messages.value = []
    currentQuote.value = null
  }

  return {
    isOpen,
    messages,
    isLoading,
    currentQuote,
    openChat,
    closeChat,
    addMessage,
    sendMessage,
    clearMessages,
  }
})

