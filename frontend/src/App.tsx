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
import { apiRequest } from './services/api'

const routeFromPath = () => {
  const path = window.location.pathname

  if (path.startsWith('/destinasi/')) {
    return { page: 'detail', id: path.split('/').pop() || '' }
  }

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

  const [user, setUser] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  const [favorites, setFavorites] = useState<number[]>([])
  const [loginPrompt, setLoginPrompt] = useState(false)

  // Mengambil favorites dari Backend 2
  const loadFavorites = async () => {
    try {
      const result = await apiRequest('/api/favorites')

      const favoriteIds = result.favorites.map(
        (item: { destinationId: string }) =>
          Number(item.destinationId),
      )

      setFavorites(favoriteIds)
    } catch (error) {
      console.error('Gagal mengambil favorites:', error)
    }
  }

  // Memeriksa token dan memulihkan session saat aplikasi dibuka
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) return

    let active = true

    const loadSession = async () => {
      try {
        const result = await apiRequest('/api/users/me')

        if (!active) return

        setUser(result.user.name)
        setUserEmail(result.user.email)

        await loadFavorites()
      } catch (error) {
        console.error('Session tidak valid:', error)

        if (active) {
          localStorage.removeItem('token')
          setUser(null)
          setUserEmail(null)
          setFavorites([])
        }
      }
    }

    loadSession()

    return () => {
      active = false
    }
  }, [])

  // Mengatur browser back dan forward
  useEffect(() => {
    const onPop = () => setRoute(routeFromPath())

    window.addEventListener('popstate', onPop)

    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Navigasi halaman
  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    setRoute(routeFromPath())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Login atau register berhasil
  const auth = (account: Account) => {
    setUser(account.name)
    setUserEmail(account.email)

    navigate('/')

    loadFavorites()
  }

  // Logout
  const logout = () => {
    localStorage.removeItem('token')

    setUser(null)
    setUserEmail(null)
    setFavorites([])

    navigate('/masuk')
  }

  // Menambah atau menghapus favorites melalui Backend 2
  const toggleFavorite = async (id: number) => {
    if (!user) {
      setLoginPrompt(true)
      return
    }

    const isFavorite = favorites.includes(id)

    try {
      if (isFavorite) {
        await apiRequest(`/api/favorites/${id}`, {
          method: 'DELETE',
        })

        setFavorites((current) =>
          current.filter((item) => item !== id),
        )
      } else {
        await apiRequest('/api/favorites', {
          method: 'POST',
          body: JSON.stringify({
            destinationId: id,
          }),
        })

        setFavorites((current) =>
          current.includes(id) ? current : [...current, id],
        )
      }
    } catch (error) {
      console.error('Gagal mengubah favorites:', error)
      alert(
        error instanceof Error
          ? error.message
          : 'Gagal memperbarui wishlist.',
      )
    }
  }

  // Update profile melalui Backend 2
  const updateProfile = async (account: Account) => {
    try {
      const result = await apiRequest('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify({
          name: account.name,
          province: account.province || '',
          bio: account.bio || '',
        }),
      })

      setUser(result.user.name)
      setUserEmail(result.user.email)
    } catch (error) {
      console.error('Gagal memperbarui profile:', error)
      throw error
    }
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