/** 菜单配置：每个菜单项对应一个路由 */
export interface MenuItem {
  key: string
  label: string
  icon: string
  path: string
  children?: MenuItem[]
}

const menuConfig: MenuItem[] = [
  {
    key: 'dashboard',
    label: '仪表盘',
    icon: '📊',
    path: '/',
  },
  {
    key: 'echarts',
    label: 'ECharts 图表',
    icon: '📈',
    path: '/echarts',
    children: [
      {
        key: 'echarts-basic',
        label: '基础图表',
        icon: '📋',
        path: '/echarts/basic',
      },
      {
        key: 'echarts-advanced',
        label: '高级图表',
        icon: '🎯',
        path: '/echarts/advanced',
      },
    ],
  },
  {
    key: 'settings',
    label: '设置',
    icon: '⚙️',
    path: '/settings',
  },
]

export default menuConfig
