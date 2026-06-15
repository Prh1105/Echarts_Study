import { NavLink } from 'react-router-dom'
import menuConfig from '../menuConfig'
import styles from './asider.module.css'

interface AsiderProps {
  collapsed: boolean
}

function Asider({ collapsed }: AsiderProps) {
  return (
    <nav className={styles.asider}>
      {menuConfig.map(item => (
        <div key={item.key}>
          <NavLink
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `${styles.menuItem} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.icon}>{item.icon}</span>
            {!collapsed && <span className={styles.label}>{item.label}</span>}
          </NavLink>

          {/* 子菜单 */}
          {item.children && !collapsed && (
            <div className={styles.subMenu}>
              {item.children.map(child => (
                <NavLink
                  key={child.key}
                  to={child.path}
                  className={({ isActive }) =>
                    `${styles.menuItem} ${isActive ? styles.active : ''}`
                  }
                >
                  <span className={styles.icon}>{child.icon}</span>
                  <span className={styles.label}>{child.label}</span>
                </NavLink>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  )
}

export default Asider
