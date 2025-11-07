<template>
  <div class="contact-page">
    <NavBar />
    <div class="page-content">
      <div class="page-header">
        <h1>联系我们</h1>
        <p>提交您的需求，我们会快速响应</p>
      </div>

      <div class="container">
        <div class="contact-content">
          <div class="contact-form-wrapper">
            <h2>提交需求</h2>
            <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
              <el-form-item label="姓名" prop="name">
                <el-input v-model="form.name" placeholder="请输入您的姓名" />
              </el-form-item>
              <el-form-item label="公司" prop="company">
                <el-input v-model="form.company" placeholder="请输入公司名称" />
              </el-form-item>
              <el-form-item label="电话" prop="phone">
                <el-input v-model="form.phone" placeholder="请输入联系电话" />
              </el-form-item>
              <el-form-item label="邮箱" prop="email">
                <el-input v-model="form.email" placeholder="请输入邮箱地址" />
              </el-form-item>
              <el-form-item label="项目类型" prop="projectType">
                <el-select v-model="form.projectType" placeholder="请选择项目类型">
                  <el-option label="小程序" value="miniprogram" />
                  <el-option label="APP" value="app" />
                  <el-option label="官网" value="website" />
                  <el-option label="企业系统" value="system" />
                </el-select>
              </el-form-item>
              <el-form-item label="项目描述" prop="description">
                <el-input
                  v-model="form.description"
                  type="textarea"
                  :rows="6"
                  placeholder="请详细描述您的项目需求..."
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" size="large" @click="submitForm" :loading="submitting">
                  提交需求
                </el-button>
                <el-button size="large" @click="openChat">或使用AI智能咨询</el-button>
              </el-form-item>
            </el-form>
          </div>

          <div class="contact-info">
            <h2>联系方式</h2>
            <div class="info-item">
              <el-icon :size="24"><Message /></el-icon>
              <div>
                <h3>邮箱</h3>
                <p>contact@liuxing.tech</p>
              </div>
            </div>
            <div class="info-item">
              <el-icon :size="24"><Phone /></el-icon>
              <div>
                <h3>电话</h3>
                <p>400-XXX-XXXX</p>
              </div>
            </div>
            <div class="info-item">
              <el-icon :size="24"><Location /></el-icon>
              <div>
                <h3>地址</h3>
                <p>北京市朝阳区XXX</p>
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
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useChatStore } from '@/stores/chat'
import { Message, Phone, Location } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import api from '@/api'

const router = useRouter()
const route = useRoute()
const chatStore = useChatStore()

const formRef = ref<FormInstance>()
const submitting = ref(false)

const form = reactive({
  name: '',
  company: '',
  phone: '',
  email: '',
  projectType: '',
  description: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' },
  ],
  projectType: [{ required: true, message: '请选择项目类型', trigger: 'change' }],
  description: [{ required: true, message: '请输入项目描述', trigger: 'blur' }],
}

// 如果有报价单ID，填充相关信息
if (route.query.quoteId) {
  // 这里可以从store或API获取报价单信息并填充表单
}

const submitForm = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true
      try {
        await api.post('/contact', form)
        ElMessage.success('提交成功！我们会在1小时内联系您。')
        formRef.value.resetFields()
      } catch (error) {
        ElMessage.error('提交失败，请稍后重试')
      } finally {
        submitting.value = false
      }
    }
  })
}

const openChat = () => {
  chatStore.openChat()
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.contact-page {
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

.contact-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: $spacing-xxl;
  padding: $spacing-xxl 0;

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.contact-form-wrapper {
  background: white;
  padding: $spacing-xl;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;

  h2 {
    font-size: 28px;
    margin-bottom: $spacing-lg;
    color: $text-color;
  }
}

.contact-info {
  h2 {
    font-size: 28px;
    margin-bottom: $spacing-lg;
    color: $text-color;
  }
}

.info-item {
  display: flex;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  padding: $spacing-md;
  background: $bg-light;
  border-radius: $border-radius-md;

  .el-icon {
    color: $primary-color;
    flex-shrink: 0;
  }

  h3 {
    font-size: 16px;
    margin-bottom: $spacing-xs;
    color: $text-color;
  }

  p {
    color: #666;
    margin: 0;
  }
}
</style>

