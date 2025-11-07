# SCSS导入修复指南

所有使用 `@include mobile` 或 `@include tablet` 的Vue组件需要在 `<style>` 标签开头添加：

```scss
<style lang="scss" scoped>
@import '@/styles/variables.scss';
// ... 其他样式
</style>
```

需要修复的文件列表：
1. frontend/src/views/Home.vue ✅ (已修复)
2. frontend/src/views/Cases.vue
3. frontend/src/views/About.vue
4. frontend/src/views/Contact.vue
5. frontend/src/views/ServiceDetail.vue
6. frontend/src/views/CaseDetail.vue
7. frontend/src/views/Services.vue
8. frontend/src/components/NavBar.vue
9. frontend/src/components/Footer.vue
10. frontend/src/components/AiChatButton.vue ✅ (已修复)

