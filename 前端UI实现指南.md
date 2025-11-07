# 前端UI实现指南

基于 `UI设计方案.md` 的实现步骤。

## 一、更新配色变量

### 1. 更新 `frontend/src/styles/variables.scss`

```scss
// 品牌颜色变量（更新为最终配色）
$primary-color: #7b61ff; // 紫色 - 主色
$accent-color: #ff66c4; // 玫红色 - 辅助色（更新色值）
$text-color: #1a1a1a; // 黑色 - 正文文字
$text-secondary: #4a4a4a; // 深灰 - 次要文字
$bg-light: #f5f5f7; // 浅灰 - 辅助背景
$bg-white: #ffffff; // 白色 - 主背景
$border-light: #e0e0e6; // 浅灰边框

// 更新渐变色
$gradient-primary: linear-gradient(135deg, #7b61ff 0%, #ff66c4 100%);
$gradient-button: linear-gradient(135deg, #7b61ff 0%, #5a40e8 100%);
```

## 二、实现导航栏样式

### 更新 `frontend/src/components/NavBar.vue` 样式

```scss
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  height: 70px;
  background: rgba(255, 255, 255, 0);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  z-index: 1000;

  &.scrolled {
    background: #ffffff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

    .nav-link {
      color: #1a1a1a;

      &:hover, &.active {
        color: #7b61ff;
      }
    }

    .logo {
      color: #7b61ff;
    }
  }

  // 默认状态（透明背景）
  .nav-link {
    color: #ffffff;

    &:hover, &.active {
      color: #7b61ff;
    }
  }

  .logo {
    color: #ffffff;
  }

  .contact-btn {
    background: #ff66c4;
    border-color: #ff66c4;

    &:hover {
      background: #e855b8;
    }
  }
}
```

## 三、实现Banner区域

### 更新 `frontend/src/views/Home.vue` Banner样式

```scss
.banner {
  min-height: 600px;
  background: linear-gradient(135deg, #f5f5f7 0%, #ffffff 100%);
  position: relative;
  overflow: hidden;

  .banner-content {
    h1 {
      font-size: 56px;
      font-weight: 700;
      background: linear-gradient(135deg, #7b61ff 0%, #ff66c4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .btn-cta {
      background: #ff66c4;
      color: white;
      border: none;

      &:hover {
        background: #e855b8;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 102, 196, 0.3);
      }
    }
  }
}
```

## 四、更新服务卡片样式

### 更新服务卡片hover效果

```scss
.service-card {
  background: #ffffff;
  border: 1px solid #e0e0e6;
  border-radius: 12px;

  &:hover {
    border-color: #7b61ff;
    box-shadow: 0 4px 12px rgba(123, 97, 255, 0.1);
    transform: translateY(-4px);
  }

  .service-icon {
    color: #7b61ff;
  }
}
```

## 五、更新案例卡片样式

### 更新案例卡片和筛选标签

```scss
.case-filter {
  .filter-tag {
    background: #ffffff;
    color: #4a4a4a;
    border: 1px solid #e0e0e6;
    border-radius: 20px;

    &.active {
      background: #7b61ff;
      color: #ffffff;
      border-color: #7b61ff;
    }
  }
}

.case-card {
  background: #ffffff;
  border: 1px solid #e0e0e6;
  border-radius: 12px;

  &:hover {
    border-color: #7b61ff;
    box-shadow: 0 4px 12px rgba(123, 97, 255, 0.1);
  }
}
```

## 六、更新AI报价按钮

### 更新 `frontend/src/components/AiChatButton.vue` 悬浮按钮

```scss
.chat-button {
  width: 120px;
  height: 56px;
  background: linear-gradient(135deg, #7b61ff 0%, #5a40e8 100%);
  border-radius: 28px;
  box-shadow: 0 4px 16px rgba(123, 97, 255, 0.3);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 20px rgba(123, 97, 255, 0.4);
  }

  .button-text {
    color: white;
    font-size: 14px;
  }
}

.chat-header {
  background: linear-gradient(135deg, #7b61ff 0%, #5a40e8 100%);
  color: white;
}
```

## 七、实施检查清单

### 配色更新
- [ ] 更新 variables.scss 中的色值
- [ ] 将所有 #ff5ca8 替换为 #ff66c4（玫红色）
- [ ] 确保所有组件使用统一的颜色变量

### 样式实现
- [ ] 导航栏透明/白色切换
- [ ] Banner渐变背景和按钮
- [ ] 服务卡片hover效果
- [ ] 案例卡片和筛选标签
- [ ] AI报价按钮样式

### 响应式适配
- [ ] PC端布局（≥1025px）
- [ ] 平板布局（769px-1024px）
- [ ] 移动端布局（≤768px）

### 交互效果
- [ ] 所有hover状态
- [ ] 过渡动画（0.3s ease）
- [ ] 滚动效果

## 八、测试验证

### 功能测试
1. 导航栏滚动效果
2. 所有按钮hover效果
3. 卡片hover效果
4. 响应式布局切换

### 视觉测试
1. 配色是否符合设计方案
2. 字体大小和间距
3. 圆角和阴影效果
4. 动画流畅度

### 兼容性测试
1. Chrome浏览器
2. Firefox浏览器
3. Safari浏览器
4. Edge浏览器

## 九、参考资源

- **UI设计方案**：`UI设计方案.md`
- **配色规范**：`frontend/src/styles/variables.scss`
- **参考网站**：http://www.tobosoft.com.cn/opencms/tb02/html/homePage.html

---

按照以上步骤逐步实现，确保UI完全符合设计方案！

