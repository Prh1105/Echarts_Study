这是一篇关于我对Echarts学习的记录仓库，用于记录我的学习过程

---

## 2026-06-15上午：基础项目布局搭建

### 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript 6.0 |
| 构建 | Vite 8 |
| 路由 | react-router-dom v7 |
| 图表 | ECharts 6（待接入） |
| 样式 | CSS Modules（零依赖） |

### 目录结构

```
my-app/src/
├── main.tsx                    ← BrowserRouter 包裹入口
├── App.tsx                     ← Routes 定义（Layout 作为父路由）
├── index.css                   ← 全局样式
├── layout/
│   ├── index.tsx               ← 布局容器：组合4区域 + 折叠状态管理
│   ├── layout.module.css       ← Flexbox 布局（Header/Asider/Content/Footer 四区块定位）
│   ├── menuConfig.ts           ← 菜单配置数组（路由路径 + 图标 + 文字）
│   ├── Header/
│   │   ├── index.tsx           ← 顶栏：Logo + 折叠按钮 + 用户信息
│   │   └── header.module.css
│   ├── Asider/
│   │   ├── index.tsx           ← 侧边栏：遍历 menuConfig 生成 NavLink 菜单
│   │   └── asider.module.css
│   ├── Content/
│   │   ├── index.tsx           ← <Outlet /> 占位符，子路由页面在此渲染
│   │   └── content.module.css
│   └── Footer/
│       ├── index.tsx           ← 底栏：版权信息
│       └── footer.module.css
└── pages/
    ├── Dashboard/index.tsx      ← 路由 /（仪表盘首页）
    ├── EChartsBasic/index.tsx   ← 路由 /echarts/basic（基础图表页）
    ├── EChartsAdvanced/index.tsx← 路由 /echarts/advanced（高级图表页）
    └── Settings/index.tsx       ← 路由 /settings（设置页）
```

### 页面布局结构

```
┌─────────────────── Header (64px) ───────────────────┐
│  ☰ Logo                              👤 Admin       │
├──────── Asider ────────┼────── Content ─────────────┤
│  📊 仪表盘             │                            │
│  📈 ECharts 图表       │   <Outlet />               │
│    📋 基础图表         │   子路由页面在此渲染        │
│    🎯 高级图表         │                            │
│  ⚙️ 设置              │                            │
├─────────────────── Footer (48px) ───────────────────┤
│       © 2026 ECharts Dashboard                     │
└─────────────────────────────────────────────────────┘
```

### 路由设计

```
/                     → Dashboard       （仪表盘首页）
/echarts/basic        → EChartsBasic    （基础图表页）
/echarts/advanced     → EChartsAdvanced （高级图表页）
/settings             → Settings        （设置页）
```

**嵌套路由原理**：`App.tsx` 中 `<Route path="/" element={<Layout />}>` 将 Layout 作为父路由，Layout 内的 `<Content />` 组件通过 `<Outlet />` 作为子路由的渲染出口——切换 URL 时只有中间内容区变化，Header/Asider/Footer 保持不变。

### 侧边栏折叠交互

```
Header 折叠按钮 onClick
  → onToggle()
    → setCollapsed(prev => !prev)
      → layout/index.tsx: asider 容器追加 .collapsed 类 → 宽度 220px → 64px
      → Asider 组件: collapsed=true → 隐藏菜单文字，只保留图标
```

| 状态 | Asider 宽度 | 菜单显示 |
|------|------------|----------|
| `collapsed: false` | 220px | 图标 + 文字 |
| `collapsed: true` | 64px | 仅图标 |

### 关键知识点

- **`<Outlet />`**（react-router-dom）：嵌套路由的占位符组件，父路由渲染 Layout 外壳，子路由页面渲染在 Outlet 所在位置
- **`<NavLink>`**（react-router-dom）：与 `<a>` 标签类似，但能通过 `isActive` 自动匹配当前 URL 并添加激活样式
- **CSS Modules**：`.module.css` 后缀使得类名自动哈希化，组件间样式天然隔离，不会冲突
- **`useState` 状态提升**：`collapsed` 状态定义在 `layout/index.tsx`（共同父组件），通过 props 分别下传给 Header（按钮）和 Asider（宽度响应）

## 2026-06-15下午：具体应用
首先想要使用Echarts的基本图表，必须先进行依赖的安装
```bash
npm install echarts
```
若是想要使用React语法使用Echarts，需要先安装`echarts-for-react`依赖，因为`echarts-for-react`依赖于`tslib`，所以需要同时安装`tslib`依赖。
```bash
npm install echarts-for-react
npm install tslib
```
具体的使用案例可以查看`src/pages/Dashboard/index.tsx`文件。
之后对于具体的图片数据配置项，按照我的理解我认为主要的属性有以下几个：
1.首先对于大小的设置，通过直接的css样式进行设置，同时可以使用resize({width:?,height:?})进行设置。
2.对于主题的设置，则在初始化时直接设置，对于颜色的设置，则是在options中使用color进行设置，可以直接在option中设置颜色，也可以在series中针对特定的series设置颜色；高亮属性则是使用emphasis进行设置。
3.针对图表数据的设置，有两种方案：第一种是直接在xAxis、yAxis中设置类目内容，在series中设置具体数据；第二种则是使用dataset进行数据绑定，dimensions中给出类目轴，在source中给出具体数据，同时通过类似于键值对的方式来进行数据与类目轴的绑定，也可以使用encode对类目轴进行绑定；在每个series中seriesLayoutBy属性可以指定Echart表是按照row或者column创建