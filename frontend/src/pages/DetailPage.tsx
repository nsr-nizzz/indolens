import { Icon } from '../components/Icons'
import { DestinationCard, SectionTitle, SharedProps } from '../components/Layout'
import { DESTINATION_BY_ID, DESTINATION_BY_SLUG, destinations } from '../data/destinations'
import { IndolensIR } from '../ir/engine'

export function DetailPage({
  slugOrId,
  navigate,
  favorites,
  toggleFavorite,
  engine,
}: SharedProps & { slugOrId: string; engine: IndolensIR }) {
  const item =
    DESTINATION_BY_SLUG.get(slugOrId) ||
    DESTINATION_BY_ID.get(Number(slugOrId)) ||
    destinations[0]

  const related = destinations
    .filter((d) => d.id !== item.id && (d.type === item.type || d.province === item.province))
    .slice(0, 3)

  const indexed = engine.indexedById.get(item.id)
  const topTerms = indexed
    ? Array.from(indexed.tfidf.entries())
        .map(([term, weight]) => ({
          term,
          tf: indexed.tf.get(term) ?? 0,
          idf: engine.idf.get(term) ?? 0,
          weight,
        }))
        .sort((a, b) => b.weight - a.weight)
        .slice(0, 10)
    : []

  return (
    <main className="detail-page">
      <section
        className="detail-hero"
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(2,25,40,.82), rgba(2,25,40,.12)), url(${item.image})`,
        }}
      >
        <div>
          <span className="type-tag">
            #{item.id} · {item.type}
          </span>
          <h1>{item.destination}</h1>
          <p>
            <Icon name="map" /> {item.province}
          </p>
        </div>
        <button
          className={`detail-favorite ${favorites.includes(item.id) ? 'saved' : ''}`}
          onClick={() => toggleFavorite(item.id)}
        >
          <Icon name="heart" /> {favorites.includes(item.id) ? 'Tersimpan di Favorit' : 'Simpan Favorit'}
        </button>
      </section>

      <section className="detail-content">
        <div className="detail-description">
          <span className="eyebrow">Tentang destinasi</span>
          <h2>Keindahan yang layak dijelajahi</h2>
          <p>{item.description}</p>
        </div>
        <div className="info-grid">
          {[
            ['Waktu terbaik berkunjung', item.best_time],
            ['Kisaran harga tiket', item.ticket_range],
            ['Popularitas destinasi', item.popularity.replace('_', ' ')],
          ].map(([title, value], i) => (
            <div className="info-card" key={title}>
              <b>0{i + 1}</b>
              <small>{title}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      {indexed && (
        <section className="detail-ir-section">
          <div className="detail-ir-card">
            <div className="detail-ir-head">
              <div>
                <span className="eyebrow">Representasi Dokumen IR</span>
                <h3>Preprocessing &amp; Pembobotan TF-IDF Dokumen #{item.id}</h3>
              </div>
              <div className="norm-pill">
                <small>Panjang Vektor ||d||</small>
                <strong>{indexed.norm.toFixed(4)}</strong>
              </div>
            </div>
            <p className="detail-ir-meta">
              Token awal: <b>{indexed.preprocess.tokens.length}</b> · Stopword dibuang:{' '}
              <b>{indexed.preprocess.removedStopwords.length}</b> · Term unik setelah stemming:{' '}
              <b>{indexed.tf.size}</b>
            </p>
            <div className="table-scroll">
              <table className="mini-table">
                <thead>
                  <tr>
                    <th>Term (Stem)</th>
                    <th>TF(d)</th>
                    <th>df(t)</th>
                    <th>IDF(t)</th>
                    <th>Bobot TF-IDF</th>
                  </tr>
                </thead>
                <tbody>
                  {topTerms.map((t) => (
                    <tr key={t.term}>
                      <td>
                        <code>{t.term}</code>
                      </td>
                      <td>{t.tf}</td>
                      <td>{engine.df.get(t.term) ?? 0}</td>
                      <td>{t.idf.toFixed(4)}</td>
                      <td>
                        <strong>{t.weight.toFixed(4)}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="section related">
        <SectionTitle
          align="left"
          eyebrow="Jelajahi lagi"
          title={
            <>
              Destinasi <span>Serupa</span>
            </>
          }
          subtitle="Temukan tempat lain dengan kategori atau provinsi yang sama."
        />
        <div className="card-grid">
          {related.map((d) => (
            <DestinationCard
              key={d.id}
              item={d}
              navigate={navigate}
              favorite={favorites.includes(d.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
