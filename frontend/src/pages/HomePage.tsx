import { FormEvent, useEffect, useState } from 'react'
import { DestinationCard, SafeImage, SectionTitle, SharedProps } from '../components/Layout'
import { Icon } from '../components/Icons'
import { CATEGORIES, DESTINATION_BY_ID, PROVINCES, destinations } from '../data/destinations'
import { IndolensIR } from '../ir/engine'

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0)
  const [node, setNode] = useState<HTMLSpanElement | null>(null)

  useEffect(() => {
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const start = performance.now()
        const run = (now: number) => {
          const progress = Math.min(1, (now - start) / 1000)
          setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))))
          if (progress < 1) requestAnimationFrame(run)
        }
        requestAnimationFrame(run)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, target])

  return (
    <span ref={setNode}>
      {value}
      {suffix}
    </span>
  )
}

export function HomePage({
  navigate,
  favorites,
  toggleFavorite,
  engine,
}: SharedProps & { engine: IndolensIR }) {
  const [query, setQuery] = useState('')
  const [searchMethod, setSearchMethod] = useState<'vsm' | 'boolean'>('vsm')

  const featured = [76, 143, 56, 88]
    .map((id) => DESTINATION_BY_ID.get(id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    params.set('method', searchMethod)
    navigate(`/pencarian?${params.toString()}`)
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow light">Tourism Information Retrieval</span>
          <h1>
            Temukan Keindahan
            <br />
            <em>Indonesia</em>
          </h1>
          <p>
            Jelajahi {destinations.length} destinasi Nusantara dari dataset{' '}
            <code>LorthGyu/indonesian-tourism</code> dengan Boolean Retrieval &amp; Vector Space
            Model.
          </p>
        </div>

        <form className="hero-search" onSubmit={submit}>
          <Icon name="search" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              searchMethod === 'vsm'
                ? 'Cari dengan VSM, misal: snorkeling terumbu karang raja ampat'
                : 'Cari Boolean, misal: candi AND (yogyakarta OR tengah) NOT laut'
            }
            aria-label="Cari destinasi"
          />
          <div className="hero-method-switch" role="group" aria-label="Pilih metode pencarian">
            <button
              type="button"
              className={searchMethod === 'vsm' ? 'active' : ''}
              onClick={() => setSearchMethod('vsm')}
            >
              VSM
            </button>
            <button
              type="button"
              className={searchMethod === 'boolean' ? 'active' : ''}
              onClick={() => setSearchMethod('boolean')}
            >
              Boolean
            </button>
          </div>
          <button className="search-submit" type="submit" aria-label="Cari">
            <Icon name="arrow" size={18} />
            <span>Cari</span>
          </button>
        </form>
      </section>

      <section className="section soft">
        <SectionTitle
          eyebrow="Destinasi pilihan"
          title={
            <>
              Rekomendasi <span>Destinasi</span>
            </>
          }
          subtitle="Empat destinasi unggulan dari 146 tempat wisata terindeks di seluruh Indonesia."
        />
        <div className="card-grid">
          {featured.map((item) => (
            <DestinationCard
              key={item.id}
              item={item}
              navigate={navigate}
              favorite={favorites.includes(item.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
        <div className="stats">
          {[
            [destinations.length, '', 'Dokumen Destinasi'],
            [PROVINCES.length, '', 'Provinsi Indonesia'],
            [CATEGORIES.length, '', 'Kategori Wisata'],
            [engine.vocabularySize, '', 'Term Terindeks'],
          ].map(([number, suffix, label]) => (
            <div className="stat-item" key={String(label)}>
              <strong>
                <CountUp target={Number(number)} suffix={String(suffix)} />
              </strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle
          eyebrow="Tipe destinasi"
          title={
            <>
              Jelajahi Berdasarkan <span>Tipe Wisata</span>
            </>
          }
          subtitle="Klik kategori wisata untuk langsung memfilter dataset menggunakan Boolean Retrieval."
        />
        <div className="category-grid">
          {CATEGORIES.map(({ type, image, count }) => (
            <button
              key={type}
              className="category-card"
              style={{
                backgroundImage: `linear-gradient(0deg, rgba(3,25,42,.76), transparent 70%), url(${image})`,
              }}
              onClick={() => navigate(`/pencarian?method=boolean&type=${type}`)}
            >
              <div>
                <span>{type}</span>
                <p className="cat-count">{count} destinasi</p>
              </div>
              <small>
                Lihat destinasi <Icon name="arrow" size={14} />
              </small>
            </button>
          ))}
        </div>
      </section>

      <section className="section how">
        <div className="how-image">
          <SafeImage
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85"
            alt="Pemandangan Nusa Penida"
          />
        </div>
        <div className="how-copy">
          <SectionTitle
            align="left"
            eyebrow="Arsitektur IR"
            title={
              <>
                Bagaimana <span>Indolens</span> Bekerja?
              </>
            }
            subtitle="Setiap pencarian diproses melalui pipeline NLP bahasa Indonesia, pembobotan TF-IDF, dan evaluasi terukur."
          />
          {[
            [
              '01',
              'Preprocessing Bahasa Indonesia',
              'Case folding, pembersihan tanda baca, tokenisasi, penghapusan stopword, dan stemming kata berimbuhan.',
            ],
            [
              '02',
              'Boolean Retrieval & VSM (TF-IDF)',
              'Pilih Boolean Retrieval untuk filter & operator logika (AND/OR/NOT), atau Vector Space Model untuk ranking Cosine Similarity.',
            ],
            [
              '03',
              'Transparansi Perhitungan & Evaluasi',
              'Periksa tabel TF, IDF, bobot TF-IDF, dot product, panjang vektor, Top-k ranking, serta metrik Precision, Recall, F1, dan MAP.',
            ],
          ].map(([n, title, copy]) => (
            <div className="step" key={n}>
              <b>{n}</b>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </div>
          ))}
          <div className="how-actions">
            <button className="primary-btn" onClick={() => navigate('/pencarian')}>
              Mulai Pencarian <Icon name="arrow" size={16} />
            </button>
            <button className="secondary-btn" onClick={() => navigate('/evaluasi')}>
              Lihat Evaluasi Retrieval
            </button>
          </div>
        </div>
      </section>

      <section className="section cta-wrap">
        <div className="cta">
          <span className="eyebrow light">Verifikasi Sistem IR</span>
          <h2>Uji Query, Perhitungan &amp; Evaluasi</h2>
          <p>
            Jelajahi 146 destinasi wisata Indonesia sekaligus verifikasi akurasi Boolean Retrieval
            dan Vector Space Model secara langsung.
          </p>
          <button className="white-btn" onClick={() => navigate('/evaluasi')}>
            Buka Dashboard Evaluasi <Icon name="arrow" size={17} />
          </button>
        </div>
      </section>
    </main>
  )
}
