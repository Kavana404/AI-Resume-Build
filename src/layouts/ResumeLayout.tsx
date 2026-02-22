import { Outlet } from 'react-router-dom'
import { ResumeNav } from '../components/ResumeNav/ResumeNav'
import styles from './ResumeLayout.module.css'

export function ResumeLayout() {
  return (
    <div className={styles.layout}>
      <ResumeNav />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
