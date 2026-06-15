import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout'
import Dashboard from './pages/Dashboard'
import EChartsBasic from './pages/EChartsBasic'
import EChartsAdvanced from './pages/EChartsAdvanced'
import Settings from './pages/Settings'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path='echarts' element={<Navigate to='/echarts/basic' replace />}></Route>
        <Route path="echarts/basic" element={<EChartsBasic />} />
        <Route path="echarts/advanced" element={<EChartsAdvanced />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default App
