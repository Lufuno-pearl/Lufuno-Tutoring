import './globals.css'
import BottomNav from './BottomNav'
import InstallCapture from './InstallCapture'
import ViewSwitcher from './ViewSwitcher'
import AutoRefresh from './AutoRefresh'

export const metadata = {
  title: 'Aid & Ace Tutoring',
  description: 'Online tutoring in Maths, Applied Maths and Statistics for Wits students, and Maths & Physical Sciences for Gr 8-12.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light" data-bg="plain" data-theme="midnight" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Nunito:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" />
        <meta name="theme-color" content="#10244B" />
        <script dangerouslySetInnerHTML={{ __html: "try{var d=document.documentElement,t=localStorage.getItem('aa-theme'),c=localStorage.getItem('aa-chatbg');d.dataset.mode='light';d.dataset.bg='plain';d.dataset.theme=(t==='royal'||t==='ember'||t==='graphite')?t:'midnight';d.dataset.chatbg=c||'doodles'}catch(e){}" }} />
      </head>
      <body>
        <nav>
          <div className="wrap row">
            <div className="brand">Aid <span>&</span> Ace</div>
          </div>
        </nav>
        <div className="wrap" style={{ padding: '30px 20px 60px' }}>
          {children}
        </div>
        <InstallCapture />
        <AutoRefresh />
        <ViewSwitcher />
        <BottomNav />
      </body>
    </html>
  )
}
