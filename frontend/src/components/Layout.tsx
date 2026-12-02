import { ReactNode, useState } from 'react'
import { Destination } from '../data/destinations'
import { Icon } from './Icons'

export interface SharedProps {
  navigate: (path: string) => void
  favorites: number[]
  toggleFavorite: (id: number) => void
  user: string | null
}

export function Logo({
  light = false,
  navigate,
}: {
  light?: boolean
  navigate: (path: string) => void
}) {
  return (
    <button
      className={`logo ${light ? 'logo-light' : ''}`}
      onClick={() => navigate('/')}
      aria-label="Indolens, kembali ke beranda"
    >
      <img
        src="/assets/indolens-mark.jpg"
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none'
        }}
      />
      <span className="logo-word">
        indolens<b>.</b>
      </span>
    </button>
  )
}

export function Navbar({
  navigate,
  page,
  user,
  favoriteCount,
}: {
  navigate: (path: string) => void
  page: string
  user: string | null
  favoriteCount: number
}) {
  const [open, setOpen] = useState(false)
  const home = page === 'home'
  const go = (path: string) => {
    setOpen(false)
    navigate(path)
  }

  return (
    <header className={`navbar ${home ? 'navbar-overlay' : ''}`}>
      <div className="nav-inner">
        <Logo light={home} navigate={navigate} />
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <button className={page === 'home' ? 'active' : ''} onClick={() => go('/')}>
            Beranda
          </button>
          <button
            className={page === 'search' ? 'active' : ''}
            onClick={() => go('/pencarian')}
          >
            Pencarian
          </button>
          <button
            className={page === 'evaluation' ? 'active' : ''}
            onClick={() => go('/evaluasi')}
          >
            Evaluasi
          </button>
          <button className={page === 'about' ? 'active' : ''} onClick={() => go('/tentang')}>
            Tentang
          </button>
        </nav>
        <div className="nav-actions">
          {user && (
            <button
              className="icon-btn badge-wrap"
              onClick={() => go('/favorit')}
              aria-label="Destinasi favorit"
              title="Destinasi Favorit"
            >
              <Icon name="heart" />
              {favoriteCount > 0 && <span className="fav-badge">{favoriteCount}</span>}
            </button>
          )}
          {user ? (
            <button
              className="user-pill"
              onClick={() => go('/akun')}
              title="Buka akun"
            >
              <span>{user.charAt(0).toUpperCase()}</span>
              <b>{user.split(' ')[0]}</b>
            </button>
          ) : (
            <>
              <button className="login-link" onClick={() => go('/masuk')}>
                Masuk
              </button>
              <button className="primary-btn compact" onClick={() => go('/daftar')}>
                Daftar <Icon name="arrow" size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string
  title: ReactNode
  subtitle: string
  align?: 'center' | 'left'
}) {
  return (
    <div className={`section-title ${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}

export function SafeImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`img-fallback ${className || ''}`} aria-label={alt}>
        <Icon name="map" size={28} />
        <span>{alt}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />
}

export function DestinationCard({
  item,
  navigate,
  favorite,
  toggleFavorite,
}: {
  item: Destination
  navigate: (path: string) => void
  favorite: boolean
  toggleFavorite: (id: number) => void
}) {
  return (
    <article className="destination-card">
      <div className="card-image" onClick={() => navigate(`/destinasi/${item.slug}`)}>
        <SafeImage src={item.image} alt={item.destination} />
        <span className="type-tag">{item.type}</span>
        <button
          className={`favorite-btn ${favorite ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(item.id)
          }}
          aria-label={favorite ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}
          title={favorite ? 'Tersimpan di favorit' : 'Simpan ke favorit'}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>
      <button className="card-copy" onClick={() => navigate(`/destinasi/${item.slug}`)}>
        <h3>{item.destination}</h3>
        <p>
          <Icon name="map" size={14} /> {item.province}
        </p>
      </button>
    </article>
  )
}

export function EmptyState({
  title,
  copy,
  action,
  onClick,
}: {
  title: string
  copy: string
  action: string
  onClick: () => void
}) {
  return (
    <div className="empty-state">
      <div>
        <Icon name="map" size={32} />
      </div>
      <h2>{title}</h2>
      <p>{copy}</p>
      <button className="primary-btn" onClick={onClick}>
        {action} <Icon name="arrow" size={16} />
      </button>
    </div>
  )
}

export function AuthModal({
  close,
  navigate,
}: {
  close: () => void
  navigate: (path: string) => void
}) {
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="auth-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Tutup">
          <Icon name="close" />
        </button>
        <div className="modal-icon">
          <Icon name="heart" />
        </div>
        <h2>Simpan destinasi favoritmu</h2>
        <p>
          Masuk atau buat akun untuk menyimpan destinasi ke wishlist pribadimu.
        </p>
        <button className="primary-btn full" onClick={() => navigate('/masuk')}>
          Masuk
        </button>
        <button className="secondary-btn full" onClick={() => navigate('/daftar')}>
          Buat akun baru
        </button>
      </div>
    </div>
  )
}

export function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <Logo light navigate={navigate} />
          <p>
            Platform Tourism Information Retrieval berbasis dataset LorthGyu/indonesian-tourism
            (146 destinasi) dengan Preprocessing, Boolean Retrieval, Vector Space Model (TF-IDF &amp;
            Cosine Similarity), dan Evaluasi Retrieval.
          </p>
        </div>
        <div>
          <h4>Navigasi</h4>
          <button onClick={() => navigate('/')}>Beranda</button>
          <button onClick={() => navigate('/pencarian')}>Pencarian</button>
          <button onClick={() => navigate('/evaluasi')}>Evaluasi Retrieval</button>
          <button onClick={() => navigate('/tentang')}>Tentang &amp; Metode</button>
        </div>
        <div>
          <h4>Metode Pencarian</h4>
          <button onClick={() => navigate('/pencarian?method=boolean')}>Boolean Retrieval</button>
          <button onClick={() => navigate('/pencarian?method=vsm')}>Vector Space Model</button>
          <button onClick={() => navigate('/evaluasi')}>Benchmark MAP &amp; P@k</button>
        </div>
        <div>
          <h4>Jelajahi</h4>
          <button onClick={() => navigate('/favorit')}>Destinasi Favorit</button>
          <button onClick={() => navigate('/masuk')}>Masuk</button>
          <button onClick={() => navigate('/daftar')}>Buat Akun</button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Indolens. Jelajahi keindahan Indonesia.</span>
        <span>Dataset: LorthGyu/indonesian-tourism (146 Dokumen)</span>
      </div>
    </footer>
  )
}
