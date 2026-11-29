import { useEffect } from 'react'
import { Footer, Header } from './components/Layout'
import { LangProvider } from './lib/i18n'
import { useRoute } from './lib/router'
import BoardPage from './pages/BoardPage'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'

function Routes() {
  const route = useRoute()

  // New page -> start at the top (home sections handle their own scroll)
  useEffect(() => {
    if (route.page !== 'home' || !route.section) window.scrollTo(0, 0)
  }, [route.page, route.id, route.section])

  if (route.page === 'board') return <BoardPage id={route.id} />
  if (route.page === 'project') return <ProjectPage id={route.id} />
  return <Home section={route.section} />
}

export default function App() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Routes />
      </main>
      <Footer />
    </LangProvider>
  )
}
