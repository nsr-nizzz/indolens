import { useMemo, useState } from 'react'
import { Icon } from '../components/Icons'
import { CATEGORIES, PROVINCES, destinations } from '../data/destinations'
import { IndolensIR } from '../ir/engine'
import { preprocessText } from '../ir/preprocessing'

export function AboutPage({
  navigate,
  engine,
}: {
  navigate: (path: string) => void
  engine: IndolensIR
}) {
  const [sampleText, setSampleText] = useState(
    'Menyelam menikmati keindahan terumbu karang di Raja Ampat yang sangat menenangkan!',
  )
  const samplePrep = useMemo(() => preprocessText(sampleText), [sampleText])

  return (
    <main>
      <section
        className="about-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(3,34,49,.88), rgba(3,34,49,.18)), url(https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=85)`,
        }}
      >
        <span className="eyebrow light">Arsitektur &amp; Metodologi</span>
        <h1>
          Membantu kamu menemukan
          <br />
          Indonesia yang <em>lebih relevan.</em>
        </h1>
        <p>
          Indolens mengimplementasikan sistem Temu Kembali Informasi (Information Retrieval) secara
          transparan dan dapat diverifikasi.
        </p>
      </section>

      <section className="section about-intro">
        <div>
          <span className="eyebrow">Apa itu Indolens</span>
          <h2>Sistem Pencarian Wisata Berbasis IR</h2>
        </div>
        <p>
          Indolens mengindeks seluruh <strong>{destinations.length} dokumen destinasi wisata</strong>{' '}
          dari dataset <code>LorthGyu/indonesian-tourism</code> mencakup{' '}
          <strong>{PROVINCES.length} provinsi</strong> dan <strong>{CATEGORIES.length} kategori</strong>{' '}
          dengan total <strong>{engine.vocabularySize} term unik</strong> pada Inverted Index.
        </p>
      </section>

      <section className="section method-cards">
        <div className="method-card dark">
          <small>01 / Exact Matching</small>
          <h2>Boolean Retrieval</h2>
          <p>
            Menggunakan operator logika <strong>AND</strong>, <strong>OR</strong>, dan{' '}
            <strong>NOT</strong> serta tanda kurung di atas Inverted Index hasil stemming,
            dikombinasikan dengan filter terstruktur (kategori, provinsi, waktu, tiket, popularitas).
          </p>
          <code>(snorkeling OR menyelam) AND karang NOT gunung</code>
        </div>
        <div className="method-card">
          <small>02 / Ranked Retrieval</small>
          <h2>Vector Space Model</h2>
          <p>
            Dokumen dan query direpresentasikan sebagai vektor bobot TF-IDF menggunakan{' '}
            <code>IDF(t) = log10((N + 1) / df(t))</code>, lalu diurutkan berdasarkan{' '}
            <strong>Cosine Similarity</strong> untuk menghasilkan Top-k ranking.
          </p>
          <div className="formula">Cosine(q, d) = (q · d) / (||q|| × ||d||)</div>
        </div>
      </section>

      <section className="section soft">
        <div className="prep-playground">
          <div>
            <span className="eyebrow">Simulator Preprocessing</span>
            <h2>Uji 5 Tahap Text Preprocessing Secara Langsung</h2>
            <p>
              Ketik kalimat apa saja untuk melihat bagaimana sistem melakukan Case Folding,
              Cleaning, Tokenisasi, Stopword Removal, dan Stemming bahasa Indonesia.
            </p>
            <input
              className="prep-input"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Ketik teks wisata untuk diuji..."
            />
          </div>

          <div className="pipeline-steps">
            <div>
              <small>1. Case Folding</small>
              <code>{samplePrep.caseFolded || '—'}</code>
            </div>
            <div>
              <small>2. Cleaning (Hapus tanda baca &amp; angka)</small>
              <code>{samplePrep.cleaned || '—'}</code>
            </div>
            <div>
              <small>3. Tokenisasi ({samplePrep.tokens.length} token)</small>
              <div className="token-list">
                {samplePrep.tokens.map((t, i) => (
                  <span key={`${t}-${i}`}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              <small>4. Stopword Removal ({samplePrep.removedStopwords.length} kata dibuang)</small>
              <div className="token-list muted">
                {samplePrep.removedStopwords.length ? (
                  samplePrep.removedStopwords.map((t, i) => <span key={`${t}-${i}`}>{t}</span>)
                ) : (
                  <em>Tidak ada stopword</em>
                )}
              </div>
            </div>
            <div>
              <small>5. Stemming ({samplePrep.stems.length} term final)</small>
              <div className="token-list">
                {samplePrep.stemMappings.map((m) => (
                  <span className="matched" key={m.token}>
                    {m.token === m.stem ? m.stem : `${m.token} → ${m.stem}`}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dataset">
        <div>
          <span className="eyebrow">Dataset LorthGyu/indonesian-tourism</span>
          <h2>146 Destinasi Terstruktur dari Hugging Face</h2>
        </div>
        <div className="dataset-fields">
          {[
            'id (1–146)',
            'destination',
            'province (37)',
            'type (7 kategori)',
            'description',
            'best_time',
            'ticket_range',
            'popularity',
          ].map((field) => (
            <span key={field}>{field}</span>
          ))}
        </div>
        <div className="how-actions">
          <button className="primary-btn" onClick={() => navigate('/pencarian')}>
            Mulai Pencarian <Icon name="arrow" size={17} />
          </button>
          <button className="secondary-btn" onClick={() => navigate('/evaluasi')}>
            Buka Evaluasi Retrieval
          </button>
        </div>
      </section>
    </main>
  )
}
