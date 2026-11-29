import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react'

type Destination = {
  id: string
  destination: string
  province: string
  type: 'alam' | 'pantai' | 'gunung' | 'budaya' | 'kuliner' | 'bahari' | 'sejarah'
  description: string
  best_time: string
  ticket_range: string
  popularity: 'sangat_populer' | 'populer' | 'tersembunyi'
  image: string
}

type Keyword = { id: number; value: string; status: 'off' | 'and' | 'not'; or: boolean }
type FilterStatus = 'off' | 'include' | 'exclude'
type Account = { name: string; email: string; password: string; province?: string; bio?: string }

const provinces = [
  'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Sumatera Selatan', 'Kepulauan Bangka Belitung',
  'Bengkulu', 'Lampung', 'DKI Jakarta', 'Banten', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Bali',
  'Nusa Tenggara Barat', 'Nusa Tenggara Timur', 'Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan',
  'Kalimantan Timur', 'Kalimantan Utara', 'Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat',
  'Sulawesi Selatan', 'Sulawesi Tenggara', 'Maluku', 'Maluku Utara', 'Papua', 'Papua Barat', 'Papua Barat Daya',
  'Papua Tengah', 'Papua Pegunungan', 'Papua Selatan',
]

const destinations: Destination[] = [
  {
    id: 'gunung-bromo',
    destination: 'Gunung Bromo',
    province: 'Jawa Timur',
    type: 'gunung',
    description:
      'Gunung Bromo menawarkan panorama kaldera luas, lautan pasir, dan matahari terbit yang ikonik. Perjalanan dengan jip menuju Penanjakan dilanjutkan berjalan kaki ke kawah menjadi pengalaman favorit wisatawan. Udara pegunungan yang sejuk dan budaya masyarakat Tengger membuat kawasan ini terasa begitu khas.',
    best_time: 'Mei–September (musim kemarau)',
    ticket_range: 'Rp29.000–Rp220.000',
    popularity: 'sangat_populer',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'raja-ampat',
    destination: 'Raja Ampat',
    province: 'Papua Barat Daya',
    type: 'bahari',
    description:
      'Raja Ampat adalah surga bahari dengan gugusan pulau karst, laut sebening kristal, dan biodiversitas bawah laut yang luar biasa. Wisatawan dapat menyelam, snorkeling, atau mendaki titik pandang Piaynemo. Perjalanan ke wilayah ini memerlukan perencanaan, tetapi setiap sudut panoramanya memberi pengalaman yang tak terlupakan.',
    best_time: 'Oktober–April',
    ticket_range: 'Rp500.000–Rp1.000.000',
    popularity: 'sangat_populer',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'candi-borobudur',
    destination: 'Candi Borobudur',
    province: 'Jawa Tengah',
    type: 'sejarah',
    description:
      'Candi Borobudur merupakan mahakarya arsitektur Buddha terbesar di dunia. Ribuan panel relief menyimpan kisah kehidupan dan nilai kebajikan, sementara lanskap perbukitan Menoreh mengelilingi kompleks candi. Datanglah pagi hari untuk suasana tenang dan cahaya lembut yang memperindah detail batu bersejarah.',
    best_time: 'April–Oktober, pagi hari',
    ticket_range: 'Rp25.000–Rp120.000',
    popularity: 'sangat_populer',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'nusa-penida',
    destination: 'Nusa Penida',
    province: 'Bali',
    type: 'pantai',
    description:
      'Nusa Penida dikenal melalui tebing dramatis Kelingking, teluk biru, dan pantai tersembunyi. Pulau ini cocok untuk penjelajah yang menyukai perjalanan darat, panorama pesisir, serta snorkeling bersama pari manta. Kondisi jalan berliku membuat perjalanan lebih nyaman dengan pengemudi lokal berpengalaman.',
    best_time: 'April–Oktober',
    ticket_range: 'Rp10.000–Rp50.000',
    popularity: 'sangat_populer',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'danau-toba',
    destination: 'Danau Toba',
    province: 'Sumatera Utara',
    type: 'alam',
    description:
      'Danau Toba membentang luas di kaldera vulkanik purba dengan Pulau Samosir di tengahnya. Selain menikmati panorama danau, pengunjung dapat mengenal tradisi Batak, rumah adat, serta kuliner lokal. Suasana tenang dan udara sejuk menjadikannya pilihan ideal untuk perjalanan santai bersama keluarga.',
    best_time: 'Mei–September',
    ticket_range: 'Gratis–Rp20.000',
    popularity: 'populer',
    image: 'https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tanjung-aan',
    destination: 'Pantai Tanjung Aan',
    province: 'Nusa Tenggara Barat',
    type: 'pantai',
    description:
      'Pantai Tanjung Aan di Lombok memikat dengan garis pantai panjang, pasir halus seperti merica, dan air laut bergradasi biru. Bukit Merese di dekatnya menjadi tempat terbaik menikmati matahari terbenam. Ombaknya relatif tenang sehingga nyaman untuk berenang dan bersantai sepanjang hari.',
    best_time: 'April–Oktober',
    ticket_range: 'Rp10.000–Rp20.000',
    popularity: 'populer',
    image: 'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'desa-penglipuran',
    destination: 'Desa Penglipuran',
    province: 'Bali',
    type: 'budaya',
    description:
      'Desa Penglipuran mempertahankan tata ruang tradisional Bali, gerbang rumah seragam, dan lingkungan yang sangat terawat. Wisatawan dapat berjalan di jalan utama tanpa kendaraan, berbincang dengan warga, dan melihat praktik budaya sehari-hari. Hutan bambu di sisi desa memberi suasana rindang dan menenangkan.',
    best_time: 'Sepanjang tahun, pagi hari',
    ticket_range: 'Rp25.000–Rp50.000',
    popularity: 'populer',
    image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'kota-tua',
    destination: 'Kota Tua Jakarta',
    province: 'DKI Jakarta',
    type: 'sejarah',
    description:
      'Kota Tua Jakarta membawa pengunjung menelusuri bangunan kolonial, museum, dan ruang publik bersejarah di sekitar Taman Fatahillah. Kawasan ini mudah dijangkau transportasi umum dan ramai oleh komunitas kreatif. Sore hari cocok untuk berjalan santai sambil menikmati arsitektur dan kuliner lokal.',
    best_time: 'Mei–September, sore hari',
    ticket_range: 'Gratis–Rp15.000',
    popularity: 'populer',
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=85',
  },
]

const categories = [
  ['alam', destinations[4].image],
  ['pantai', destinations[5].image],
  ['gunung', destinations[0].image],
  ['budaya', destinations[6].image],
  ['kuliner', 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=85'],
  ['bahari', destinations[1].image],
  ['sejarah', destinations[2].image],
] as const

const Icon = ({ name, size = 20 }: { name: 'search' | 'heart' | 'user' | 'arrow' | 'map' | 'menu' | 'close' | 'check' | 'eye'; size?: number }) => {
  const paths: Record<string, ReactNode> = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    map: <><path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" /><path d="M9 3v15M15 6v15" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const routeFromPath = () => {
  const path = window.location.pathname
  if (path.startsWith('/destinasi/')) return { page: 'detail', id: path.split('/').pop() }
  if (path === '/pencarian') return { page: 'search' }
  if (path === '/favorit') return { page: 'favorites' }
  if (path === '/tentang') return { page: 'about' }
  if (path === '/masuk') return { page: 'login' }
  if (path === '/daftar') return { page: 'register' }
  if (path === '/akun') return { page: 'account' }
  return { page: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(routeFromPath)
  const [user, setUser] = useState<string | null>(() => localStorage.getItem('indolens-user'))
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('indolens-user-email'))
  const [favorites, setFavorites] = useState<string[]>(() => {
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
    if (userEmail) localStorage.setItem(`indolens-favorites:${userEmail}`, JSON.stringify(favorites))
  }, [favorites, userEmail])
  useEffect(() => {
    const elements = document.querySelectorAll('.section, .page-heading, .search-layout, .result-card, .detail-content, .about-intro, .method-card')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -45px' })
    elements.forEach((element) => {
      element.classList.add('reveal')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [route])

  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    setRoute(routeFromPath())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const toggleFavorite = (id: string) => {
    if (!user) return setLoginPrompt(true)
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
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
    localStorage.setItem('indolens-accounts', JSON.stringify(accounts.map((item) => item.email === userEmail ? account : item)))
    if (userEmail && userEmail !== account.email) {
      localStorage.setItem(`indolens-favorites:${account.email}`, JSON.stringify(favorites))
      localStorage.removeItem(`indolens-favorites:${userEmail}`)
    }
    localStorage.setItem('indolens-user', account.name)
    localStorage.setItem('indolens-user-email', account.email)
    setUser(account.name)
    setUserEmail(account.email)
  }

  const page = route.page === 'home' ? <Home navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} user={user} />
    : route.page === 'search' ? <SearchPage navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} user={user} />
    : route.page === 'detail' ? <DetailPage id={route.id || ''} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} user={user} />
    : route.page === 'favorites' ? <FavoritesPage navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} user={user} />
    : route.page === 'about' ? <AboutPage navigate={navigate} />
    : route.page === 'login' ? <LoginPage navigate={navigate} auth={auth} />
    : route.page === 'register' ? <RegisterPage navigate={navigate} auth={auth} />
    : user && userEmail ? <AccountPage navigate={navigate} user={user} email={userEmail} updateProfile={updateProfile} logout={logout} favorites={favorites} />
    : <LoginPage navigate={navigate} auth={auth} />

  return (
    <div className="app">
      <Navbar navigate={navigate} page={route.page} user={user} />
      {page}
      <Footer navigate={navigate} />
      {loginPrompt && <AuthModal close={() => setLoginPrompt(false)} navigate={(path) => { setLoginPrompt(false); navigate(path) }} />}
    </div>
  )
}

function Logo({ light = false, navigate }: { light?: boolean; navigate: (path: string) => void }) {
  return <button className={`logo ${light ? 'logo-light' : ''}`} onClick={() => navigate('/')} aria-label="Indolens, kembali ke beranda"><img src="/assets/indolens-mark.png" alt="" /> <span className="logo-word">indolens<b>.</b></span></button>
}

function Navbar({ navigate, page, user }: { navigate: (path: string) => void; page: string; user: string | null }) {
  const [open, setOpen] = useState(false)
  const home = page === 'home'
  const go = (path: string) => { setOpen(false); navigate(path) }
  return (
    <header className={`navbar ${home ? 'navbar-overlay' : ''}`}>
      <div className="nav-inner">
        <Logo light={home} navigate={navigate} />
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Buka menu"><Icon name={open ? 'close' : 'menu'} /></button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <button className={page === 'home' ? 'active' : ''} onClick={() => go('/')}>Beranda</button>
          <button className={page === 'search' ? 'active' : ''} onClick={() => go('/pencarian')}>Pencarian</button>
          <button className={page === 'about' ? 'active' : ''} onClick={() => go('/tentang')}>Tentang</button>
        </nav>
        <div className="nav-actions">
          {user && <button className="icon-btn" onClick={() => go('/favorit')} aria-label="Destinasi favorit"><Icon name="heart" /></button>}
          {user ? <button className="user-pill" onClick={() => go('/akun')} title="Buka akun"><span>{user.charAt(0)}</span><b>{user.split(' ')[0]}</b></button> : <><button className="login-link" onClick={() => go('/masuk')}>Masuk</button><button className="primary-btn compact" onClick={() => go('/daftar')}>Daftar <Icon name="arrow" size={16} /></button></>}
        </div>
      </div>
    </header>
  )
}

function Home({ navigate, favorites, toggleFavorite, user }: SharedProps) {
  const [query, setQuery] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate(`/pencarian?q=${encodeURIComponent(query)}`)
  }
  return (
    <main>
      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow light">Jelajahi Nusantara</span>
          <h1>Temukan Keindahan<br /><em>Indonesia</em></h1>
          <p>Jelajahi destinasi menakjubkan dari setiap sudut Nusantara.</p>
        </div>
        <form className="hero-search" onSubmit={submit}>
          <Icon name="search" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari destinasi, misalnya pantai di Lombok" aria-label="Cari destinasi" />
          <button className="search-submit" aria-label="Cari"><Icon name="arrow" size={18} /><span>Cari</span></button>
        </form>
      </section>

      <section className="section soft">
        <SectionTitle eyebrow="Destinasi pilihan" title={<>Rekomendasi <span>Destinasi</span></>} subtitle="Temukan destinasi wisata menarik dari berbagai penjuru Indonesia." />
        <div className="card-grid">
          {destinations.slice(0, 4).map((item) => <DestinationCard key={item.id} item={item} navigate={navigate} favorite={favorites.includes(item.id)} toggleFavorite={toggleFavorite} authenticated={Boolean(user)} />)}
        </div>
        <div className="stats">
          {[[200, '+', 'Destinasi'], [38, '', 'Provinsi'], [7, '', 'Kategori Wisata'], [65, '+', 'Destinasi Unik']].map(([number, suffix, label]) => <div className="stat-item" key={label}><strong><CountUp target={Number(number)} suffix={String(suffix)} /></strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Tipe destinasi" title={<>Jelajahi Berdasarkan <span>Tipe Wisata</span></>} subtitle="Temukan destinasi wisata sesuai minat dan pengalaman yang ingin kamu jelajahi." />
        <div className="category-grid">
          {categories.map(([name, image]) => (
            <button key={name} className="category-card" style={{ backgroundImage: `linear-gradient(0deg, rgba(3,25,42,.72), transparent 70%), url(${image})` }} onClick={() => navigate(`/pencarian?type=${name}`)}>
              <span>{name}</span><small>Lihat destinasi <Icon name="arrow" size={14} /></small>
            </button>
          ))}
        </div>
      </section>

      <section className="section how">
        <div className="how-image"><img src={destinations[3].image} alt="Pemandangan Nusa Penida" /></div>
        <div className="how-copy">
          <SectionTitle align="left" eyebrow="Cara kerja" title={<>Bagaimana <span>Indolens</span> Bekerja?</>} subtitle="Temukan destinasi wisata melalui proses pencarian informasi yang mudah dan relevan." />
          {[
            ['01', 'Masukkan kata kunci', 'Ketik destinasi atau informasi wisata yang ingin kamu temukan.'],
            ['02', 'Pilih metode pencarian', 'Gunakan Boolean Retrieval untuk pencarian berbasis filter atau VSM untuk pencarian berdasarkan relevansi.'],
            ['03', 'Temukan destinasi relevan', 'Jelajahi hasil pencarian dan lihat informasi lengkap destinasi pilihanmu.'],
          ].map(([n, title, copy]) => <div className="step" key={n}><b>{n}</b><div><h3>{title}</h3><p>{copy}</p></div></div>)}
        </div>
      </section>

      <section className="section cta-wrap">
        <div className="cta">
          <span className="eyebrow light">Mulai perjalananmu</span>
          <h2>Jelajahi Keindahan Nusantara</h2>
          <p>Temukan tempat baru dan destinasi menarik di seluruh Indonesia.</p>
          <button className="white-btn" onClick={() => navigate('/pencarian')}>Mulai Jelajahi <Icon name="arrow" size={17} /></button>
        </div>
      </section>
    </main>
  )
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0)
  const [node, setNode] = useState<HTMLSpanElement | null>(null)
  useEffect(() => {
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const start = performance.now()
      const run = (now: number) => {
        const progress = Math.min(1, (now - start) / 1100)
        setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) requestAnimationFrame(run)
      }
      requestAnimationFrame(run)
      observer.disconnect()
    }, { threshold: .5 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, target])
  return <span ref={setNode}>{value}{suffix}</span>
}

function SectionTitle({ eyebrow, title, subtitle, align = 'center' }: { eyebrow: string; title: ReactNode; subtitle: string; align?: 'center' | 'left' }) {
  return <div className={`section-title ${align}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{subtitle}</p></div>
}

type SharedProps = { navigate: (path: string) => void; favorites: string[]; toggleFavorite: (id: string) => void; user: string | null }

function DestinationCard({ item, navigate, favorite, toggleFavorite, authenticated }: { item: Destination; navigate: (path: string) => void; favorite: boolean; toggleFavorite: (id: string) => void; authenticated: boolean }) {
  return (
    <article className="destination-card">
      <div className="card-image" onClick={() => navigate(`/destinasi/${item.id}`)}>
        <img src={item.image} alt={item.destination} />
        <span className="type-tag">{item.type}</span>
        {authenticated && <button className={`favorite-btn ${favorite ? 'saved' : ''}`} onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id) }} aria-label={favorite ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}><Icon name="heart" size={18} /></button>}
      </div>
      <button className="card-copy" onClick={() => navigate(`/destinasi/${item.id}`)}>
        <h3>{item.destination}</h3><p><Icon name="map" size={14} /> {item.province}</p>
      </button>
    </article>
  )
}

function SearchPage({ navigate, favorites, toggleFavorite, user }: SharedProps) {
  const params = new URLSearchParams(window.location.search)
  const [method, setMethod] = useState<'boolean' | 'vsm'>('boolean')
  const [query, setQuery] = useState(params.get('q') || '')
  const [keywords, setKeywords] = useState<Keyword[]>(() => {
    const initial = (params.get('q') || '').split(/\s+/).filter(Boolean)
    return initial.map((value, id) => ({ id, value, status: 'and', or: false }))
  })
  const [excludedWords, setExcludedWords] = useState<{ id: number; value: string }[]>([])
  const [filters, setFilters] = useState<Record<string, FilterStatus>>(() => params.get('type') ? { [`type:${params.get('type')}`]: 'include' } : {})
  const [limit, setLimit] = useState('semua')
  const [page, setPage] = useState(1)

  const results = useMemo(() => {
    const passesGroup = (prefix: string, value: string) => {
      const group = Object.entries(filters).filter(([key]) => key.startsWith(`${prefix}:`))
      const included = group.filter(([, status]) => status === 'include').map(([key]) => key.slice(prefix.length + 1))
      const excluded = group.filter(([, status]) => status === 'exclude').map(([key]) => key.slice(prefix.length + 1))
      return (!included.length || included.includes(value)) && !excluded.includes(value)
    }
    const ticketGroup = (item: Destination) => {
      const numeric = [...item.ticket_range.matchAll(/\d[\d.]*/g)].map((match) => Number(match[0].replaceAll('.', '')))
      if (item.ticket_range.toLowerCase().includes('gratis')) return 'Gratis'
      if (Math.min(...numeric) < 50000) return 'Di bawah Rp50.000'
      return 'Rp50.000 ke atas'
    }
    let list = method === 'boolean' ? destinations.filter((d) =>
      passesGroup('type', d.type) &&
      passesGroup('province', d.province) &&
      passesGroup('popularity', d.popularity) &&
      passesGroup('best_time', d.best_time.toLowerCase().includes('sepanjang') ? 'Sepanjang tahun' : d.best_time.toLowerCase().includes('pagi') ? 'Pagi hari' : d.best_time.toLowerCase().includes('sore') ? 'Sore hari' : 'Musim kemarau') &&
      passesGroup('ticket', ticketGroup(d))
    ) : destinations
    if (method === 'boolean') {
      const active = keywords.filter((k) => k.status !== 'off' && k.value.trim())
      list = list.filter((d) => {
        const text = `${d.destination} ${d.province} ${d.type} ${d.description}`.toLowerCase()
        const required = active.filter((k) => k.status === 'and' && !k.or)
        const alternatives = active.filter((k) => k.status === 'and' && k.or)
        const excluded = [...active.filter((k) => k.status === 'not').map((k) => k.value), ...excludedWords.map((word) => word.value)].filter(Boolean)
        return required.every((k) => text.includes(k.value.toLowerCase())) && (!alternatives.length || alternatives.some((k) => text.includes(k.value.toLowerCase()))) && excluded.every((word) => !text.includes(word.toLowerCase()))
      })
      return list.map((item) => ({ item, score: 0 }))
    }
    const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
    return list.map((item) => {
      const text = `${item.destination} ${item.province} ${item.type} ${item.description}`.toLowerCase()
      const hits = words.reduce((sum, word) => sum + (text.includes(word) ? 1 : 0), 0)
      const score = words.length ? Math.min(.98, .34 + (hits / words.length) * .61) : .42
      return { item, score }
    }).filter((x) => !words.length || x.score > .34).sort((a, b) => b.score - a.score)
  }, [method, keywords, excludedWords, query, filters])
  const perPage = limit === 'semua' ? 4 : Number(limit)
  const pages = Math.max(1, Math.ceil(results.length / perPage))
  const visible = results.slice((page - 1) * perPage, page * perPage)
  const expression = [...keywords.filter((k) => k.status !== 'off' && k.value).map((k) => `${k.status === 'not' ? 'NOT ' : ''}${k.or ? `OR ${k.value}` : k.value}`), ...excludedWords.filter((word) => word.value).map((word) => `NOT ${word.value}`)].join(' AND ').replace('AND OR', 'OR') || 'Belum ada query'
  const cycle = (id: number) => setKeywords((items) => items.map((k) => k.id === id ? { ...k, status: k.status === 'off' ? 'and' : k.status === 'and' ? 'not' : 'off' } : k))
  const addKeyword = () => setKeywords((items) => [...items, { id: Date.now(), value: '', status: 'off', or: false }])
  const addExcludedWord = () => setExcludedWords((items) => [...items, { id: Date.now(), value: '' }])
  const cycleFilter = (key: string) => setFilters((current) => ({ ...current, [key]: current[key] === 'include' ? 'exclude' : current[key] === 'exclude' ? 'off' : 'include' }))
  const filterSections = [
    { key: 'type', title: 'Jenis wisata', options: categories.map(([name]) => name) },
    { key: 'province', title: 'Provinsi', options: provinces },
    { key: 'best_time', title: 'Waktu terbaik', options: ['Musim kemarau', 'Sepanjang tahun', 'Pagi hari', 'Sore hari'] },
    { key: 'ticket', title: 'Kisaran tiket', options: ['Gratis', 'Di bawah Rp50.000', 'Rp50.000 ke atas'] },
    { key: 'popularity', title: 'Popularitas', options: ['sangat_populer', 'populer', 'tersembunyi'] },
  ]

  return (
    <main className="page-main">
      <div className="page-heading">
        <span className="eyebrow">Information retrieval</span><h1>Pencarian Destinasi</h1><p>Temukan destinasi berdasarkan kata kunci dan filter pencarian.</p>
      </div>
      <div className={`search-layout ${method === 'vsm' ? 'vsm-layout' : ''}`}>
        {method === 'boolean' && <aside className="filter-panel">
          <div className="filter-title"><div><span className="eyebrow">Filter dataset</span><h3>Filter Hasil</h3></div><button className="text-btn" onClick={() => setFilters({})}>Reset</button></div>
          <div className="filter-legend"><span><i className="legend-check"><Icon name="check" size={11} /></i> Sertakan</span><span><i className="legend-exclude"><Icon name="close" size={11} /></i> Kecualikan</span></div>
          {filterSections.map((section) => <div className="filter-group" key={section.key}>
            <h4>{section.title} <span>{section.options.length}</span></h4>
            <div className={section.key === 'province' ? 'filter-options province-options' : 'filter-options'}>
              {section.options.map((option) => {
                const status = filters[`${section.key}:${option}`] || 'off'
                return <button className={`filter-option ${status}`} key={option} onClick={() => { cycleFilter(`${section.key}:${option}`); setPage(1) }}>
                  <i>{status === 'include' ? <Icon name="check" size={12} /> : status === 'exclude' ? <Icon name="close" size={12} /> : null}</i>
                  <span>{option.replace('_', ' ')}</span>
                </button>
              })}
            </div>
          </div>)}
          <div className="filter-group result-count"><h4>Jumlah hasil</h4><div>{['5', '10', 'semua'].map((value) => <button className={limit === value ? 'active' : ''} onClick={() => { setLimit(value); setPage(1) }} key={value}>{value === 'semua' ? 'Semua' : `Top ${value}`}</button>)}</div></div>
        </aside>}
        <div className="search-main">
          <section className="search-panel">
            <div className="method-tabs">
              <button className={method === 'boolean' ? 'active' : ''} onClick={() => { setMethod('boolean'); setPage(1) }}>Boolean Retrieval</button>
              <button className={method === 'vsm' ? 'active' : ''} onClick={() => { setMethod('vsm'); setPage(1) }}>Vector Space Model</button>
            </div>
            {method === 'vsm' ? <>
              <div className="input-with-button"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Masukkan kata kunci destinasi atau informasi wisata" /><button>Cari</button></div>
              <div className="vsm-result-count"><span>Jumlah hasil</span><div>{['5', '10', 'semua'].map((value) => <button className={limit === value ? 'active' : ''} onClick={() => { setLimit(value); setPage(1) }} key={value}>{value === 'semua' ? 'Semua' : `Top ${value}`}</button>)}</div></div>
            </> : <>
              <div className="boolean-actions"><span>Kata kunci</span><button className="text-btn" onClick={addKeyword}>+ Tambah kata kunci</button></div>
              {keywords.length ? <div className="keyword-list">
                {keywords.map((keyword) => <div className="keyword-row" key={keyword.id}>
                  <button className={`state-box ${keyword.status}`} onClick={() => cycle(keyword.id)} aria-label="Ubah status">{keyword.status === 'and' ? <Icon name="check" size={16} /> : keyword.status === 'not' ? <Icon name="close" size={16} /> : null}</button>
                  <input value={keyword.value} placeholder="Kata kunci" onChange={(e) => setKeywords((items) => items.map((k) => k.id === keyword.id ? { ...k, value: e.target.value } : k))} />
                  <button className={`or-btn ${keyword.or ? 'active' : ''}`} onClick={() => setKeywords((items) => items.map((k) => k.id === keyword.id ? { ...k, or: !k.or } : k))}>OR</button>
                  <button className="remove-keyword" onClick={() => setKeywords((items) => items.filter((k) => k.id !== keyword.id))}><Icon name="close" size={17} /></button>
                </div>)}
              </div> : <button className="add-first-keyword" onClick={addKeyword}>+ Tambahkan kata kunci</button>}
              <div className="excluded-block">
                <div className="boolean-actions"><span>Kata yang dikecualikan</span><button className="text-btn" onClick={addExcludedWord}>+ Tambah kata</button></div>
                {excludedWords.length ? <div className="keyword-list">{excludedWords.map((word) => <div className="keyword-row excluded-row" key={word.id}><span className="not-badge">NOT</span><input value={word.value} placeholder="Kata yang tidak boleh muncul" onChange={(e) => setExcludedWords((items) => items.map((item) => item.id === word.id ? { ...item, value: e.target.value } : item))} /><button className="remove-keyword" onClick={() => setExcludedWords((items) => items.filter((item) => item.id !== word.id))}><Icon name="close" size={17} /></button></div>)}</div> : <button className="add-first-keyword exclude" onClick={addExcludedWord}>+ Tambahkan kata yang dikecualikan</button>}
              </div>
              {(keywords.length > 0 || excludedWords.length > 0) && <div className="query-preview"><small>Query</small><code>{expression}</code></div>}
            </>}
          </section>
          <section className="results">
            <div className="results-head"><div><span className="eyebrow">Hasil pencarian</span><h2>{results.length} dokumen ditemukan</h2></div><p>{method === 'vsm' ? 'Diurutkan berdasarkan tingkat relevansi tertinggi.' : 'Seluruh data ditampilkan sebelum filter diterapkan.'}</p></div>
            {visible.length ? <div className="result-list">{visible.map((result, index) => (
          <article className="result-card" key={result.item.id}>
            {method === 'vsm' && <span className="rank">{(page - 1) * perPage + index + 1}</span>}
            <img src={result.item.image} alt={result.item.destination} />
            <div className="result-copy"><div className="result-labels"><span>{result.item.type}</span><span>{result.item.province}</span></div><h3>{result.item.destination}</h3><p>{result.item.description}</p><button className="detail-link" onClick={() => navigate(`/destinasi/${result.item.id}`)}>Lihat Detail <Icon name="arrow" size={16} /></button></div>
            {method === 'vsm' && <div className="score"><strong>{result.score.toFixed(3)}</strong><small>Similarity score</small><i><span style={{ width: `${result.score * 100}%` }} /></i></div>}
            {user && <button className={`favorite-result ${favorites.includes(result.item.id) ? 'saved' : ''}`} onClick={() => toggleFavorite(result.item.id)}><Icon name="heart" /></button>}
          </article>
            ))}</div> : <EmptyState title="Destinasi belum ditemukan" copy="Coba ubah kata kunci atau longgarkan filter pencarian." action="Reset pencarian" onClick={() => { setFilters({}); setQuery(''); setKeywords([]); setExcludedWords([]) }} />}
            {pages > 1 && <Pagination page={page} pages={pages} setPage={setPage} />}
          </section>
        </div>
      </div>
    </main>
  )
}

function Pagination({ page, pages, setPage }: { page: number; pages: number; setPage: (page: number) => void }) {
  return <div className="pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Sebelumnya</button>{Array.from({ length: pages }, (_, i) => <button className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)} key={i}>{i + 1}</button>)}<button disabled={page === pages} onClick={() => setPage(page + 1)}>Berikutnya</button></div>
}

function DetailPage({ id, navigate, favorites, toggleFavorite, user }: SharedProps & { id: string }) {
  const item = destinations.find((d) => d.id === id) || destinations[0]
  const related = destinations.filter((d) => d.id !== item.id && (d.type === item.type || d.province === item.province)).slice(0, 3)
  return <main className="detail-page">
    <section className="detail-hero" style={{ backgroundImage: `linear-gradient(0deg, rgba(2,25,40,.78), rgba(2,25,40,.08)), url(${item.image})` }}>
      <div><span className="type-tag">{item.type}</span><h1>{item.destination}</h1><p><Icon name="map" /> {item.province}</p></div>
      {user && <button className={`detail-favorite ${favorites.includes(item.id) ? 'saved' : ''}`} onClick={() => toggleFavorite(item.id)}><Icon name="heart" /> {favorites.includes(item.id) ? 'Tersimpan' : 'Simpan Favorit'}</button>}
    </section>
    <section className="detail-content">
      <div className="detail-description"><span className="eyebrow">Tentang destinasi</span><h2>Keindahan yang layak dijelajahi</h2><p>{item.description}</p></div>
      <div className="info-grid">
        {[['Waktu terbaik berkunjung', item.best_time], ['Kisaran harga tiket', item.ticket_range], ['Popularitas destinasi', item.popularity.replace('_', ' ')]].map(([title, value], i) => <div className="info-card" key={title}><b>0{i + 1}</b><small>{title}</small><strong>{value}</strong></div>)}
      </div>
    </section>
    <section className="section related"><SectionTitle align="left" eyebrow="Jelajahi lagi" title={<>Destinasi <span>Serupa</span></>} subtitle="Temukan tempat lain dengan pengalaman yang tak kalah menarik." /><div className="card-grid">{related.map((d) => <DestinationCard key={d.id} item={d} navigate={navigate} favorite={favorites.includes(d.id)} toggleFavorite={toggleFavorite} authenticated={Boolean(user)} />)}</div></section>
  </main>
}

function FavoritesPage({ navigate, favorites, toggleFavorite, user }: SharedProps) {
  const items = destinations.filter((d) => favorites.includes(d.id))
  return <main className="page-main"><div className="page-heading"><span className="eyebrow">Koleksi pribadi</span><h1>Destinasi Favorit</h1><p>Simpan tempat yang ingin kamu jelajahi dalam satu koleksi.</p></div>
    <section className="section favorites-section">{user && items.length ? <div className="card-grid">{items.map((d) => <DestinationCard key={d.id} item={d} navigate={navigate} favorite toggleFavorite={toggleFavorite} authenticated />)}</div> : <EmptyState title={user ? 'Belum ada destinasi favorit.' : 'Masuk untuk melihat wishlist.'} copy={user ? 'Temukan destinasi menarik dan simpan tempat yang ingin kamu kunjungi.' : 'Wishlist hanya tersedia untuk pengguna yang sudah masuk.'} action={user ? 'Jelajahi Destinasi' : 'Masuk'} onClick={() => navigate(user ? '/pencarian' : '/masuk')} />}</section>
  </main>
}

function AboutPage({ navigate }: { navigate: (path: string) => void }) {
  return <main>
    <section className="about-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(3,34,49,.88), rgba(3,34,49,.15)), url(${destinations[1].image})` }}><span className="eyebrow light">Tentang kami</span><h1>Membantu kamu menemukan<br />Indonesia yang <em>lebih dekat.</em></h1><p>Indolens menghubungkan rasa ingin tahu dengan informasi destinasi yang relevan.</p></section>
    <section className="section about-intro"><div><span className="eyebrow">Apa itu Indolens</span><h2>Pencarian wisata yang lebih cerdas</h2></div><p>Indolens adalah platform Tourism & Destination Information Retrieval yang dirancang untuk membantu pengguna menemukan informasi wisata Indonesia berdasarkan kata kunci, wilayah, tipe wisata, dan relevansi dokumen.</p></section>
    <section className="section method-cards">
      <div className="method-card dark"><small>01 / Exact matching</small><h2>Boolean Retrieval</h2><p>Menggunakan operator AND, OR, dan NOT untuk menghasilkan dokumen yang benar-benar memenuhi kondisi query pengguna.</p><code>pantai AND (Lombok OR Bali) NOT gunung</code></div>
      <div className="method-card"><small>02 / Ranked retrieval</small><h2>Vector Space Model</h2><p>Dokumen direpresentasikan sebagai vektor dengan pembobotan TF-IDF, lalu diurutkan menggunakan Cosine Similarity.</p><div className="formula">TF-IDF × Cosine Similarity</div></div>
    </section>
    <section className="section dataset"><div><span className="eyebrow">Dataset destinasi</span><h2>Informasi yang terstruktur dan mudah dikembangkan.</h2></div><div className="dataset-fields">{['Destinasi', 'Provinsi', 'Jenis wisata', 'Deskripsi', 'Waktu terbaik', 'Kisaran tiket', 'Popularitas'].map((field) => <span key={field}>{field}</span>)}</div><button className="primary-btn" onClick={() => navigate('/pencarian')}>Mulai pencarian <Icon name="arrow" size={17} /></button></section>
  </main>
}

function LoginPage({ navigate, auth }: { navigate: (path: string) => void; auth: (account: Account) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/\S+@\S+\.\S+/.test(email)) return setError('Masukkan alamat email yang valid.')
    if (password.length < 8) return setError('Password minimal 8 karakter.')
    const accounts: Account[] = JSON.parse(localStorage.getItem('indolens-accounts') || '[]')
    const account = accounts.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password)
    if (!account) return setError('Email atau password tidak sesuai. Silakan daftar jika belum memiliki akun.')
    auth(account)
  }
  return <AuthShell title="Selamat datang kembali" subtitle="Masuk untuk menyimpan dan mengelola destinasi favoritmu."><form className="auth-form" onSubmit={submit}><label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" /></label><label>Password<div className="password-field"><input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimal 8 karakter" /><button type="button" onClick={() => setShow(!show)}><Icon name="eye" size={18} /></button></div></label><div className="form-between"><label className="checkbox"><input type="checkbox" /> Ingat saya</label><button type="button" className="text-btn">Lupa Password?</button></div>{error && <p className="form-error">{error}</p>}<button className="primary-btn full">Masuk</button><p className="auth-switch">Belum punya akun? <button type="button" onClick={() => navigate('/daftar')}>Daftar</button></p></form></AuthShell>
}

function RegisterPage({ navigate, auth }: { navigate: (path: string) => void; auth: (account: Account) => void }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', agree: false })
  const [error, setError] = useState('')
  const update = (key: string, value: string | boolean) => setForm({ ...form, [key]: value })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Nama lengkap wajib diisi.')
    if (!/\S+@\S+\.\S+/.test(form.email)) return setError('Masukkan alamat email yang valid.')
    if (form.password.length < 8) return setError('Password minimal 8 karakter.')
    if (form.password !== form.confirm) return setError('Password dan konfirmasi harus sama.')
    if (!form.agree) return setError('Setujui ketentuan penggunaan untuk melanjutkan.')
    const accounts: Account[] = JSON.parse(localStorage.getItem('indolens-accounts') || '[]')
    if (accounts.some((item) => item.email.toLowerCase() === form.email.toLowerCase())) return setError('Email sudah terdaftar. Silakan masuk.')
    const account = { name: form.name.trim(), email: form.email.trim(), password: form.password }
    localStorage.setItem('indolens-accounts', JSON.stringify([...accounts, account]))
    auth(account)
  }
  return <AuthShell title="Mulai perjalananmu" subtitle="Buat akun untuk menyimpan destinasi impianmu."><form className="auth-form" onSubmit={submit}><label>Nama lengkap<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Nama lengkap" /></label><label>Email<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="nama@email.com" /></label><div className="form-grid"><label>Password<input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="Minimal 8 karakter" /></label><label>Konfirmasi password<input type="password" value={form.confirm} onChange={(e) => update('confirm', e.target.value)} placeholder="Ulangi password" /></label></div><label className="checkbox"><input type="checkbox" checked={form.agree} onChange={(e) => update('agree', e.target.checked)} /> Saya menyetujui syarat dan ketentuan Indolens.</label>{error && <p className="form-error">{error}</p>}<button className="primary-btn full">Daftar</button><p className="auth-switch">Sudah punya akun? <button type="button" onClick={() => navigate('/masuk')}>Masuk</button></p></form></AuthShell>
}

function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return <main className="auth-page"><section className="auth-visual"><div><span className="eyebrow light">Jelajahi Indonesia</span><h2>Simpan cerita dari setiap perjalanan.</h2><p>Dari pegunungan hingga lautan, temukan destinasi yang paling sesuai untukmu.</p></div></section><section className="auth-panel"><div className="auth-box"><span className="eyebrow">Akun Indolens</span><h1>{title}</h1><p>{subtitle}</p>{children}</div></section></main>
}

function AccountPage({ navigate, user, email, updateProfile, logout, favorites }: { navigate: (path: string) => void; user: string; email: string; updateProfile: (account: Account) => void; logout: () => void; favorites: string[] }) {
  const accounts: Account[] = JSON.parse(localStorage.getItem('indolens-accounts') || '[]')
  const existing = accounts.find((item) => item.email === email) || { name: user, email, password: '' }
  const [form, setForm] = useState(existing)
  const [saved, setSaved] = useState(false)
  const update = (key: keyof Account, value: string) => setForm({ ...form, [key]: value })
  const submit = (e: FormEvent) => { e.preventDefault(); updateProfile(form); setSaved(true); window.setTimeout(() => setSaved(false), 2200) }
  return <main className="account-page">
    <aside className="account-sidebar">
      <div className="account-avatar">{user.charAt(0)}</div><h2>{user}</h2><p>{email}</p>
      <nav><button className="active">Ubah Profil</button><button onClick={() => navigate('/favorit')}>Wishlist <span>{favorites.length}</span></button><button>Pengaturan</button></nav>
      <button className="logout-btn" onClick={logout}>Keluar dari akun</button>
    </aside>
    <section className="account-content">
      <span className="eyebrow">Akun saya</span><h1>Ubah Profil</h1><p>Kelola informasi profil dan preferensi akun Indolens.</p>
      <form className="profile-form" onSubmit={submit}>
        <div className="form-grid"><label>Nama lengkap<input value={form.name} onChange={(e) => update('name', e.target.value)} /></label><label>Email<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} /></label></div>
        <label>Provinsi<select value={form.province || ''} onChange={(e) => update('province', e.target.value)}><option value="">Pilih provinsi</option>{provinces.map((province) => <option key={province}>{province}</option>)}</select></label>
        <label>Bio singkat<textarea value={form.bio || ''} onChange={(e) => update('bio', e.target.value)} placeholder="Ceritakan minat perjalananmu..." /></label>
        <div className="account-settings"><div><h3>Notifikasi rekomendasi</h3><p>Dapatkan pembaruan destinasi yang sesuai minatmu.</p></div><label className="switch"><input type="checkbox" defaultChecked /><span /></label></div>
        {saved && <p className="success-message">Perubahan profil berhasil disimpan.</p>}
        <button className="primary-btn">Simpan Perubahan</button>
      </form>
    </section>
  </main>
}

function EmptyState({ title, copy, action, onClick }: { title: string; copy: string; action: string; onClick: () => void }) {
  return <div className="empty-state"><div><Icon name="map" size={32} /></div><h2>{title}</h2><p>{copy}</p><button className="primary-btn" onClick={onClick}>{action} <Icon name="arrow" size={16} /></button></div>
}

function AuthModal({ close, navigate }: { close: () => void; navigate: (path: string) => void }) {
  return <div className="modal-backdrop" onMouseDown={close}><div className="auth-modal" onMouseDown={(e) => e.stopPropagation()}><button className="modal-close" onClick={close}><Icon name="close" /></button><div className="modal-icon"><Icon name="heart" /></div><h2>Simpan destinasi favoritmu</h2><p>Masuk atau buat akun untuk menyimpan tempat yang ingin kamu kunjungi.</p><button className="primary-btn full" onClick={() => navigate('/masuk')}>Masuk</button><button className="secondary-btn full" onClick={() => navigate('/daftar')}>Buat akun baru</button></div></div>
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return <footer><div className="footer-top"><div className="footer-brand"><Logo light navigate={navigate} /><p>Platform pencarian informasi destinasi wisata Indonesia yang relevan, ringkas, dan mudah dijelajahi.</p></div><div><h4>Navigasi</h4><button onClick={() => navigate('/')}>Beranda</button><button onClick={() => navigate('/pencarian')}>Pencarian</button><button onClick={() => navigate('/tentang')}>Tentang</button></div><div><h4>Metode Pencarian</h4><button onClick={() => navigate('/pencarian')}>Boolean Retrieval</button><button onClick={() => navigate('/pencarian')}>Vector Space Model</button></div><div><h4>Jelajahi</h4><button onClick={() => navigate('/favorit')}>Destinasi Favorit</button><button onClick={() => navigate('/daftar')}>Buat Akun</button></div></div><div className="footer-bottom"><span>© 2026 Indolens. Jelajahi keindahan Indonesia.</span><span>Tourism Information Retrieval</span></div></footer>
}
