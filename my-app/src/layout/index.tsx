import { useState } from 'react'
import Header from './Header'
import Asider from './Asider'
import Content from './Content'
import Footer from './Footer'
import styles from './layout.module.css'

function Layout() {
  const [collapsed, setCollapsed] = useState(false)

  const toggleCollapse = () => setCollapsed(prev => !prev)

  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <Header collapsed={collapsed} onToggle={toggleCollapse} />
      </div>
      <div className={`${styles.asider} ${collapsed ? styles.collapsed : ''}`}>
        <Asider collapsed={collapsed} />
      </div>
      <div className={styles.content}>
        <Content />
      </div>
      <div className={styles.footer}>
        <Footer />
      </div>
    </div>
  )
}

export default Layout
