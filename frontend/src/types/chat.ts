export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface QuoteRequest {
  id: string
  projectName: string
  projectType: 'miniprogram' | 'app' | 'website' | 'system'
  version: 'basic' | 'standard' | 'custom'
  features: string[]
  estimatedHours: number
  estimatedCost: number
  deliveryDays: number
  createdAt: Date
}

