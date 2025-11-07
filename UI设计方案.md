# 流星科技官网 UI设计方案

## 一、设计基准参考

### 1.1 参考网站分析
**参考网站**：拓保软件官网 (http://www.tobosoft.com.cn/opencms/tb02/html/homePage.html)

**核心参考要素**：
- ✅ 页面框架结构（顶部导航 + Banner + 服务区 + 案例区 + 底部）
- ✅ 模块布局逻辑（卡片式展示、网格布局、轮播展示）
- ✅ 交互逻辑（滚动效果、hover状态、响应式适配）
- ✅ 响应式规则（PC/平板/移动端布局调整）

### 1.2 品牌差异化
- **品牌名**：流星科技（替代拓保软件）
- **品牌理念**：快速响应、高效交付（与"流星"速度概念呼应）
- **视觉风格**：科技感、现代简约、专业可靠

## 二、配色方案

### 2.1 主色调

#### 紫色（#7B61FF）- 主色
**应用场景**：
- 品牌Logo标识
- 主要按钮背景
- 重点标题文字
- 导航栏激活状态
- 链接默认颜色
- 边框强调色

**使用示例**：
```css
/* Logo文字 */
.logo-text { color: #7B61FF; }

/* 主按钮 */
.btn-primary { 
  background: #7B61FF; 
  border-color: #7B61FF;
}

/* 重点标题 */
.section-title { color: #7B61FF; }
```

#### 玫红色（#FF66C4）- 辅助色/强调色
**应用场景**：
- CTA按钮（如"获取报价"、"立即咨询"）
- 悬停状态（hover时主色加深）
- 强调标签（如"热门"、"推荐"）
- 进度条、进度指示器
- 错误提示（轻度使用）

**使用示例**：
```css
/* CTA按钮 */
.btn-cta { 
  background: #FF66C4; 
}

/* Hover状态 */
.btn-primary:hover { 
  background: #5A40E8; /* 紫色加深5% */
}

.btn-cta:hover { 
  background: #E855B8; /* 玫红色加深5% */
}
```

### 2.2 中性色

#### 白色（#FFFFFF）
**应用场景**：
- 页面背景底色
- 卡片背景
- 导航栏滚动后背景
- 文字反色（深色背景上的文字）

#### 黑色（#1A1A1A）
**应用场景**：
- 正文文字颜色
- 图标默认状态
- 导航栏文字（滚动后）
- 标题文字（主要）

#### 浅灰（#F5F5F7）
**应用场景**：
- 区块分隔背景
- 输入框背景
- 禁用状态背景
- 表格行背景（交替）

#### 深灰（#4A4A4A）
**应用场景**：
- 次要文字颜色
- 边框颜色
- 图标次要状态
- 提示文字

### 2.3 配色规范总结

| 颜色 | 色值 | 主要用途 | 禁止组合 |
|------|------|----------|----------|
| 紫色主色 | #7B61FF | Logo、主按钮、重点标题 | 避免与红色、橙色搭配 |
| 玫红色 | #FF66C4 | CTA按钮、强调元素 | 避免大面积使用 |
| 白色 | #FFFFFF | 背景、卡片 | - |
| 黑色 | #1A1A1A | 正文、图标 | - |
| 浅灰 | #F5F5F7 | 分隔、输入框 | - |
| 深灰 | #4A4A4A | 次要文字、边框 | - |

## 三、首页完整UI设计方案

### 3.1 页面结构（参考拓保官网）

```
┌─────────────────────────────────────┐
│         顶部导航栏 (NavBar)          │
│  - Logo + 导航菜单                   │
│  - 默认：透明背景，白色文字          │
│  - 滚动：白色背景，黑色文字          │
├─────────────────────────────────────┤
│         Banner区域                   │
│  - 左侧：标题 + 描述 + CTA按钮       │
│  - 右侧：科技感插图（冷色调）        │
│  - 背景：渐变（浅灰→白色）           │
├─────────────────────────────────────┤
│         服务展示区                   │
│  - 4个服务卡片（网格布局）           │
│  - 卡片：白底 + 浅灰边框             │
│  - Hover：紫色边框 + 阴影            │
├─────────────────────────────────────┤
│         案例展示区                   │
│  - 案例轮播/网格                     │
│  - 筛选标签（顶部）                  │
│  - 卡片样式同服务区                  │
├─────────────────────────────────────┤
│         技术优势区                   │
│  - 4个优势点（图标 + 文字）          │
│  - 图标：紫色填充                    │
├─────────────────────────────────────┤
│         客户评价区                   │
│  - 评价卡片（3列网格）               │
│  - 背景：浅灰                        │
├─────────────────────────────────────┤
│         页脚 (Footer)                │
│  - 深色背景（黑色）                  │
│  - 文字：白色/浅灰                   │
└─────────────────────────────────────┘
```

### 3.2 各区块详细设计

#### 3.2.1 顶部导航栏

**默认状态（页面顶部）**：
- 背景：透明（rgba(255, 255, 255, 0)）
- 文字颜色：白色（#FFFFFF）
- Logo：白色文字或紫色Logo图标
- 高度：70px
- 阴影：无

**滚动状态（滚动后）**：
- 背景：白色（#FFFFFF），带轻微阴影
- 文字颜色：黑色（#1A1A1A）
- Logo：紫色（#7B61FF）
- 过渡动画：0.3s ease

**交互状态**：
- 导航链接hover：下划线（紫色，2px）
- 激活状态：紫色文字 + 下划线
- 联系按钮：玫红色背景（#FF66C4）

**代码实现**：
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
    background: #FFFFFF;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

    .nav-link {
      color: #1A1A1A;

      &:hover, &.active {
        color: #7B61FF;
        &::after {
          background: #7B61FF;
        }
      }
    }

    .logo {
      color: #7B61FF;
    }
  }
}
```

#### 3.2.2 Banner区域

**布局**：
- 左侧（60%）：文字内容
- 右侧（40%）：插图/动画
- 最小高度：600px（PC），500px（移动端）

**文字区域**：
- 主标题：
  - 字体大小：56px（PC），36px（移动端）
  - 颜色：渐变（#7B61FF → #FF66C4）
  - 字重：700
  - 行高：1.2
  
- 副标题：
  - 字体大小：24px（PC），18px（移动端）
  - 颜色：深灰（#4A4A4A）
  - 字重：400

- 描述文字：
  - 字体大小：18px
  - 颜色：深灰（#4A4A4A）
  - 行高：1.8

**按钮区域**：
- 主按钮（获取AI报价）：
  - 背景：玫红色（#FF66C4）
  - 文字：白色
  - 圆角：8px
  - 内边距：16px 32px
  - Hover：背景加深5%（#E855B8）
  - 图标：机器人图标（白色）

- 次要按钮（查看案例）：
  - 背景：透明
  - 边框：2px solid #7B61FF
  - 文字：紫色（#7B61FF）
  - Hover：背景紫色，文字白色

**背景装饰**：
- 渐变背景：linear-gradient(135deg, #F5F5F7 0%, #FFFFFF 100%)
- 流星装饰元素：紫色渐变线条（#7B61FF，透明度30%）

**代码实现**：
```scss
.banner {
  min-height: 600px;
  background: linear-gradient(135deg, #F5F5F7 0%, #FFFFFF 100%);
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  .banner-content {
    h1 {
      font-size: 56px;
      font-weight: 700;
      background: linear-gradient(135deg, #7B61FF 0%, #FF66C4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 24px;
    }

    .btn-cta {
      background: #FF66C4;
      color: white;
      border: none;
      padding: 16px 32px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background: #E855B8;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 102, 196, 0.3);
      }
    }
  }
}
```

#### 3.2.3 服务展示区

**布局**：
- 4列网格（PC），2列（平板），1列（移动端）
- 卡片间距：32px
- 卡片内边距：32px

**卡片样式**：
- 背景：白色（#FFFFFF）
- 边框：1px solid #E0E0E6（浅灰）
- 圆角：12px
- 阴影：无（默认）
- 过渡：all 0.3s ease

**Hover状态**：
- 边框：1px solid #7B61FF（紫色）
- 阴影：0 4px 12px rgba(123, 97, 255, 0.1)
- 变换：translateY(-4px)

**图标**：
- 大小：48px
- 颜色：紫色（#7B61FF）
- 位置：顶部居中

**文字**：
- 标题：20px，黑色（#1A1A1A），字重600
- 描述：16px，深灰（#4A4A4A），行高1.6

**代码实现**：
```scss
.service-card {
  background: #FFFFFF;
  border: 1px solid #E0E0E6;
  border-radius: 12px;
  padding: 32px;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: #7B61FF;
    box-shadow: 0 4px 12px rgba(123, 97, 255, 0.1);
    transform: translateY(-4px);
  }

  .service-icon {
    width: 48px;
    height: 48px;
    color: #7B61FF;
    margin-bottom: 24px;
  }

  h3 {
    font-size: 20px;
    color: #1A1A1A;
    font-weight: 600;
    margin-bottom: 16px;
  }

  p {
    font-size: 16px;
    color: #4A4A4A;
    line-height: 1.6;
  }
}
```

#### 3.2.4 案例展示区

**布局**：
- 顶部：筛选标签栏
- 主体：案例卡片网格（3列PC，2列平板，1列移动端）

**筛选标签**：
- 默认：白色背景，深灰文字（#4A4A4A），边框1px solid #E0E0E6
- 激活：紫色背景（#7B61FF），白色文字
- 圆角：20px
- 内边距：8px 16px

**案例卡片**：
- 背景：白色
- 边框：1px solid #E0E0E6
- 圆角：12px
- 图片：顶部，高度240px，object-fit: cover
- 内容区：内边距24px

**Hover状态**：
- 边框：紫色（#7B61FF）
- 阴影：0 4px 12px rgba(123, 97, 255, 0.1)
- 图片：轻微放大（scale(1.05)）

**代码实现**：
```scss
.case-filter {
  .filter-tag {
    background: #FFFFFF;
    color: #4A4A4A;
    border: 1px solid #E0E0E6;
    border-radius: 20px;
    padding: 8px 16px;
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background: #7B61FF;
      color: #FFFFFF;
      border-color: #7B61FF;
    }
  }
}

.case-card {
  background: #FFFFFF;
  border: 1px solid #E0E0E6;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: #7B61FF;
    box-shadow: 0 4px 12px rgba(123, 97, 255, 0.1);

    .case-image img {
      transform: scale(1.05);
    }
  }
}
```

#### 3.2.5 AI报价悬浮按钮

**位置**：
- 固定定位：右下角，距离边缘24px
- Z-index：1000（最高层）

**样式**：
- 背景：渐变（#7B61FF → #5A40E8）
- 大小：120px × 56px
- 圆角：28px（胶囊形）
- 阴影：0 4px 16px rgba(123, 97, 255, 0.3)

**内容**：
- 图标：机器人图标（白色，24px）
- 文字："AI报价"（白色，14px）
- 布局：水平排列，间距8px

**Hover状态**：
- 变换：translateY(-4px)
- 阴影加深：0 6px 20px rgba(123, 97, 255, 0.4)
- 流星动效：顶部出现流星线条动画

**代码实现**：
```scss
.ai-quote-button {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 120px;
  height: 56px;
  background: linear-gradient(135deg, #7B61FF 0%, #5A40E8 100%);
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 4px 16px rgba(123, 97, 255, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 20px rgba(123, 97, 255, 0.4);

    &::before {
      content: '';
      position: absolute;
      top: -10px;
      left: 50%;
      width: 2px;
      height: 20px;
      background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.6), transparent);
      animation: meteor-trail 1.5s infinite;
    }
  }
}

@keyframes meteor-trail {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(10px);
  }
}
```

## 四、核心页面设计

### 4.1 服务介绍页

**页面布局**：
- 顶部：页面标题（紫色渐变文字）
- 主体：服务列表（2列网格）
- 每个服务卡片包含：图标、标题、描述、功能列表、详情按钮

**关键元素**：
- 页面标题：48px，渐变（#7B61FF → #FF66C4）
- 服务卡片：白色背景，浅灰边框，hover时紫色边框
- 详情按钮：紫色边框，hover时紫色背景

### 4.2 案例详情页

**页面布局**：
- 顶部：案例大图（全宽，高度500px）
- 主体：左侧内容区 + 右侧信息卡片
- 底部：相关案例推荐

**关键元素**：
- 标题：36px，紫色（#7B61FF）
- 分类标签：玫红色背景（#FF66C4），白色文字
- 技术栈标签：紫色边框，紫色文字
- 成果数据：紫色数字，深灰标签

### 4.3 AI报价页（对话框）

**对话框样式**：
- 宽度：400px（PC），100vw - 32px（移动端）
- 高度：600px（最大）
- 背景：白色
- 圆角：12px
- 阴影：0 8px 24px rgba(0, 0, 0, 0.16)

**头部**：
- 背景：紫色渐变（#7B61FF → #5A40E8）
- 文字：白色
- 标题："流星科技・AI报价助手"

**消息区域**：
- 用户消息：紫色背景（#7B61FF），白色文字，右侧对齐
- AI消息：白色背景，黑色文字，左侧对齐
- 消息气泡：圆角8px，内边距12px 16px

**输入区域**：
- 输入框：浅灰背景（#F5F5F7），圆角8px
- 发送按钮：紫色背景（#7B61FF），白色图标

**报价单预览卡片**：
- 背景：白色
- 边框：2px solid #7B61FF
- 标题：紫色（#7B61FF）
- 按钮：下载（白色背景，紫色边框）+ 提交（紫色背景）

## 五、响应式适配规则

### 5.1 断点定义
- 移动端：≤768px
- 平板：769px - 1024px
- PC端：≥1025px

### 5.2 布局调整

**导航栏**：
- PC：横向菜单
- 平板：横向菜单（字体稍小）
- 移动端：汉堡菜单（折叠式）

**Banner**：
- PC：左右布局（60% + 40%）
- 平板：上下布局（文字在上）
- 移动端：垂直堆叠，文字居中

**服务/案例网格**：
- PC：4列（服务）/ 3列（案例）
- 平板：2列
- 移动端：1列

**文字大小**：
- PC：正常大小
- 平板：减小10%
- 移动端：减小20%

## 六、交互状态说明

### 6.1 按钮状态

**主按钮（紫色）**：
- 默认：背景 #7B61FF
- Hover：背景 #5A40E8，上移2px，阴影加深
- Active：背景 #4A30D4
- Disabled：背景 #E0E0E6，文字 #A0A0A0

**CTA按钮（玫红色）**：
- 默认：背景 #FF66C4
- Hover：背景 #E855B8，上移2px，阴影加深
- Active：背景 #D044A2

### 6.2 链接状态

**默认链接**：
- 颜色：紫色（#7B61FF）
- 下划线：无

**Hover链接**：
- 颜色：加深（#5A40E8）
- 下划线：2px solid #7B61FF

**激活链接**：
- 颜色：紫色（#7B61FF）
- 下划线：2px solid #7B61FF

### 6.3 卡片状态

**默认卡片**：
- 背景：白色
- 边框：1px solid #E0E0E6
- 阴影：无

**Hover卡片**：
- 背景：白色
- 边框：1px solid #7B61FF
- 阴影：0 4px 12px rgba(123, 97, 255, 0.1)
- 变换：translateY(-4px)

## 七、禁止的配色组合

### 7.1 避免的组合
1. ❌ 紫色（#7B61FF）+ 红色（避免冲突）
2. ❌ 玫红色（#FF66C4）+ 橙色（避免过于鲜艳）
3. ❌ 紫色背景 + 黑色文字（对比度不足）
4. ❌ 玫红色背景 + 深灰文字（对比度不足）

### 7.2 推荐组合
1. ✅ 紫色 + 白色（高对比度）
2. ✅ 玫红色 + 白色（高对比度）
3. ✅ 紫色 + 浅灰（柔和背景）
4. ✅ 黑色文字 + 白色背景（正文）

## 八、字体规范

### 8.1 字体选择
- **主字体**：Inter（现代无衬线字体）
- **备用字体**：-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei"

### 8.2 字号规范
- **超大标题**：56px（Banner主标题）
- **大标题**：36px（页面标题）
- **中标题**：24px（区块标题）
- **小标题**：20px（卡片标题）
- **正文**：16px（默认）
- **辅助文字**：14px（次要信息）
- **说明文字**：12px（提示、标签）

### 8.3 字重规范
- **700**：标题、强调文字
- **600**：小标题
- **500**：按钮文字
- **400**：正文（默认）

## 九、图标系统

### 9.1 图标风格
- **风格**：线性图标（与拓保官网一致）
- **粗细**：2px
- **圆角**：轻微圆角（2px）

### 9.2 图标颜色
- **默认状态**：紫色（#7B61FF）
- **激活状态**：紫色（#7B61FF）
- **Hover状态**：加深（#5A40E8）
- **禁用状态**：浅灰（#E0E0E6）

### 9.3 图标尺寸
- **小图标**：16px（内联图标）
- **中图标**：24px（按钮图标）
- **大图标**：48px（卡片图标）

## 十、实现检查清单

### 10.1 首页实现
- [ ] 导航栏透明/白色切换
- [ ] Banner渐变背景
- [ ] 服务卡片hover效果
- [ ] 案例筛选标签
- [ ] AI报价悬浮按钮
- [ ] 响应式适配

### 10.2 核心页面
- [ ] 服务介绍页布局
- [ ] 案例详情页布局
- [ ] AI报价对话框样式

### 10.3 交互效果
- [ ] 所有hover状态
- [ ] 滚动动画
- [ ] 加载动画
- [ ] 过渡动画（0.3s ease）

---

**设计完成日期**：2024年
**设计版本**：v1.0
**参考网站**：拓保软件官网

