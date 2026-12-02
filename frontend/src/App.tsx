import { useEffect, useMemo, useState } from 'react'
import { AuthModal, Footer, Navbar } from './components/Layout'
import { destinations } from './data/destinations'
import { IndolensIR } from './ir/engine'
import { AboutPage } from './pages/AboutPage'
import { Account, AccountPage, LoginPage, RegisterPage } from './pages/AuthPages'
import { DetailPage } from './pages/DetailPage'
import { EvaluationPage } from './pages/EvaluationPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { HomePage } from './pages/HomePage'
import { SearchPage } from './pages/SearchPage'

const routeFromPath = () => {
  const path = window.location.pathname
  if (path.startsWith('/destinasi/')) return { page: 'detail', id: path.split('/').pop() || '' }
  if (path === '/pencarian') return { page: 'search', id: '' }
  if (path === '/evaluasi') return { page: 'evaluation', id: '' }
  if (path === '/favorit') return { page: 'favorites', id: '' }
  if (path === '/tentang') return { page: 'about', id: '' }
  if (path === '/masuk') return { page: 'login', id: '' }
  if (path === '/daftar') return { page: 'register', id: '' }
  if (path === '/akun') return { page: 'account', id: '' }
  return { page: 'home', id: '' }
}

export default function App() {
  const engine = useMemo(() => new IndolensIR(destinations), [])
  const [route, setRoute] = useState(routeFromPath)
  const [user, setUser] = useState<string | null>(() => localStorage.getItem('indolens-user'))
  const [userEmail, setUserEmail] = useState<string | null>(() =>
    localStorage.getItem('indolens-user-email'),
  )
  const [favorites, setFavorites] = useState<number[]>(() => {
    const email = localStorage.getItem('indolens-user-email')
    return email ? JSON.parse(localStorage.getItem(`indolens-favorites:${email}`) || '[]') : []
  })
  const [loginPrompt, setLoginPrompt] = useState(false)

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`indolens-favorites:${userEmail}`, JSON.stringify(favorites))
    }
  }, [favorites, userEmail])

  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    setRoute(routeFromPath())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleFavorite = (id: number) => {
    if (!user) return setLoginPrompt(true)
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const auth = (account: Account) => {
    localStorage.setItem('indolens-user', account.name)
    localStorage.setItem('indolens-user-email', account.email)
    setUser(account.name)
    setUserEmail(account.email)
    setFavorites(JSON.parse(localStorage.getItem(`indolens-favorites:${account.email}`) || '[]'))
    navigate('/')
  }

  const logout = () => {
    localStorage.removeItem('indolens-user')
    localStorage.removeItem('indolens-user-email')
    setUser(null)
    setUserEmail(null)
    setFavorites([])
    navigate('/masuk')
  }

  const updateProfile = (account: Account) => {
    const accounts: Account[] = JSON.parse(localStorage.getItem('indolens-accounts') || '[]')
    localStorage.setItem(
      'indolens-accounts',
      JSON.stringify(accounts.map((item) => (item.email === userEmail ? account : item))),
    )
    if (userEmail && userEmail !== account.email) {
      localStorage.setItem(`indolens-favorites:${account.email}`, JSON.stringify(favorites))
      localStorage.removeItem(`indolens-favorites:${userEmail}`)
    }
    localStorage.setItem('indolens-user', account.name)
    localStorage.setItem('indolens-user-email', account.email)
    setUser(account.name)
    setUserEmail(account.email)
  }

  const page =
    route.page === 'home' ? (
      <HomePage
        navigate={navigate}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        user={user}
        engine={engine}
      />
    ) : route.page === 'search' ? (
      <SearchPage
        navigate={navigate}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        user={user}
        engine={engine}
      />
    ) : route.page === 'evaluation' ? (
      <EvaluationPage engine={engine} navigate={navigate} />
    ) : route.page === 'detail' ? (
      <DetailPage
        slugOrId={route.id}
        navigate={navigate}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        user={user}
        engine={engine}
      />
    ) : route.page === 'favorites' ? (
      <FavoritesPage
        navigate={navigate}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        user={user}
      />
    ) : route.page === 'about' ? (
      <AboutPage navigate={navigate} engine={engine} />
    ) : route.page === 'login' ? (
      <LoginPage navigate={navigate} auth={auth} />
    ) : route.page === 'register' ? (
      <RegisterPage navigate={navigate} auth={auth} />
    ) : user && userEmail ? (
      <AccountPage
        navigate={navigate}
        user={user}
        email={userEmail}
        updateProfile={updateProfile}
        logout={logout}
        favorites={favorites}
      />
    ) : (
      <LoginPage navigate={navigate} auth={auth} />
    )

  return (
    <div className="app">
      <Navbar
        navigate={navigate}
        page={route.page}
        user={user}
        favoriteCount={favorites.length}
      />
      {page}
      <Footer navigate={navigate} />
      {loginPrompt && (
        <AuthModal
          close={() => setLoginPrompt(false)}
          navigate={(path) => {
            setLoginPrompt(false)
            navigate(path)
          }}
        />
      )}
    </div>
  )
}
