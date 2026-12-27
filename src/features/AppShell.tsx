import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'
import { Navbar } from '@/components/ui/Navbar'
import { profile } from '@/config/profile'
import { useLanguage } from '@/hooks/useLanguage'
import { useTheme } from '@/hooks/useTheme'

export default function AppShell() {
  const { theme } = useTheme()
  const { t } = useLanguage()

  return (
    <>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <linearGradient
          id="icon-gradient"
          gradientUnits="userSpaceOnUse"
          x1="0"
          x2="24"
          y1="0"
          y2="0"
        >
          <stop stopColor="var(--green)" />
          <stop offset="1" stopColor="var(--blue)" />
        </linearGradient>
      </svg>

      <Navbar />
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer__inner container">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{t.footer}</span>
        </div>
      </footer>
      <ToastContainer position="top-center" theme={theme} />
    </>
  )
}
