import { DestinationCard, EmptyState, SharedProps } from '../components/Layout'
import { destinations } from '../data/destinations'

export function FavoritesPage({ navigate, favorites, toggleFavorite, user }: SharedProps) {
  const items = destinations.filter((d) => favorites.includes(d.id))

  return (
    <main className="page-main">
      <div className="page-heading">
        <span className="eyebrow">Koleksi pribadi</span>
        <h1>Destinasi Favorit</h1>
        <p>Simpan destinasi Nusantara pilihanmu ke dalam wishlist pribadi.</p>
      </div>
      <section className="section favorites-section">
        {user && items.length ? (
          <div className="card-grid">
            {items.map((d) => (
              <DestinationCard
                key={d.id}
                item={d}
                navigate={navigate}
                favorite
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title={user ? 'Belum ada destinasi favorit.' : 'Masuk untuk melihat wishlist.'}
            copy={
              user
                ? 'Temukan destinasi menarik melalui pencarian dan tekan tombol hati untuk menyimpannya.'
                : 'Wishlist destinasi favorit tersedia setelah kamu masuk ke akun Indolens.'
            }
            action={user ? 'Jelajahi Destinasi' : 'Masuk'}
            onClick={() => navigate(user ? '/pencarian' : '/masuk')}
          />
        )}
      </section>
    </main>
  )
}
