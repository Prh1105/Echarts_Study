import styles from './header.module.css'

interface HeaderProps {
  collapsed: boolean
  onToggle: () => void
}

function Header({ collapsed, onToggle }: HeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <button className={styles.collapseBtn} onClick={onToggle}>
          {collapsed ? '☰' : '✕'}
        </button>
        <span className={styles.logo}>🎨 ECharts Dashboard</span>
      </div>
      <div className={styles.right}>
        <span>👤 Admin</span>
      </div>
    </div>
  )
}

export default Header
