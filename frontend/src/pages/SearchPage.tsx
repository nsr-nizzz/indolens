import { FormEvent, useEffect, useMemo, useState } from 'react'
import { CalculationModal, CalculationModalState } from '../components/CalculationModal'
import { Icon } from '../components/Icons'
import { EmptyState, SafeImage, SharedProps } from '../components/Layout'
import { CATEGORIES, PROVINCES } from '../data/destinations'
import {
  BooleanFilterStatus,
  BooleanKeywordClause,
  IndolensIR,
} from '../ir/engine'

interface KeywordRow extends BooleanKeywordClause {
  id: number
}

const PRESET_VSM_QUERIES = [
  'snorkeling terumbu karang raja ampat',
  'candi sejarah relief arsitektur',
  'gunung kawah pendakian matahari terbit',
  'kuliner pasar makanan khas',
  'danau kaldera vulkanik sejuk',
]

const PRESET_BOOLEAN_QUERIES = [
  'candi AND (yogyakarta OR tengah) NOT laut',
  '(snorkeling OR menyelam) AND karang',
  'pantai AND pasir AND (ombak OR selancar)',
  '(desa OR kampung) AND (adat OR budaya)',
]

export function SearchPage({
  navigate,
  favorites,
  toggleFavorite,
  engine,
}: SharedProps & { engine: IndolensIR }) {
  const params = new URLSearchParams(window.location.search)
  const initialMethod = params.get('method') === 'boolean' || params.get('type') ? 'boolean' : 'vsm'
  const initialQuery = params.get('q') || (initialMethod === 'vsm' ? 'snorkeling terumbu karang' : '')

  const [method, setMethod] = useState<'boolean' | 'vsm'>(initialMethod)
  const [query, setQuery] = useState(initialQuery)
  const [rawBooleanExpr, setRawBooleanExpr] = useState(
    initialMethod === 'boolean' && params.get('q') ? params.get('q') || '' : '',
  )
  const [booleanInputMode, setBooleanInputMode] = useState<'builder' | 'expression'>(
    initialMethod === 'boolean' && params.get('q') ? 'expression' : 'builder',
  )
  const [keywords, setKeywords] = useState<KeywordRow[]>(() => {
    const initial = (params.get('q') || '').split(/\s+/).filter(Boolean)
    return initial.map((value, id) => ({ id, value, status: 'and', or: false }))
  })
  const [excludedWords, setExcludedWords] = useState<{ id: number; value: string }[]>([])
  const [filters, setFilters] = useState<Record<string, BooleanFilterStatus>>(() =>
    params.get('type') ? { [`type:${params.get('type')}`]: 'include' } : {},
  )
  const [topK, setTopK] = useState<'3' | '5' | '10' | '20' | 'all'>('10')
  const [page, setPage] = useState(1)
  const [showPipeline, setShowPipeline] = useState(true)
  const [showRankTable, setShowRankTable] = useState(true)
  const [modalState, setModalState] = useState<CalculationModalState>(null)

  useEffect(() => {
    setPage(1)
  }, [method, query, rawBooleanExpr, booleanInputMode, keywords, excludedWords, filters, topK])

  const numericTopK = topK === 'all' ? ('all' as const) : Number(topK)

  const vsmResponse = useMemo(
    () => engine.searchVSM(query, numericTopK),
    [engine, query, numericTopK],
  )

  const booleanResponse = useMemo(
    () =>
      engine.searchBoolean({
        rawExpression: booleanInputMode === 'expression' ? rawBooleanExpr : '',
        keywords: booleanInputMode === 'builder' ? keywords : [],
        excludedWords: booleanInputMode === 'builder' ? excludedWords.map((w) => w.value) : [],
        filters,
        topK: numericTopK,
      }),
    [engine, booleanInputMode, rawBooleanExpr, keywords, excludedWords, filters, numericTopK],
  )

  const activeResultsCount =
    method === 'vsm' ? vsmResponse.results.length : booleanResponse.results.length
  const totalMatchedCount =
    method === 'vsm' ? vsmResponse.totalMatched : booleanResponse.totalMatched

  const perPage = 8
  const pages = Math.max(1, Math.ceil(activeResultsCount / perPage))
  const currentPage = Math.min(page, pages)

  const visibleVsm = vsmResponse.results.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  )
  const visibleBoolean = booleanResponse.results.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  )

  const cycleKeyword = (id: number) =>
    setKeywords((items) =>
      items.map((k) =>
        k.id === id
          ? { ...k, status: k.status === 'off' ? 'and' : k.status === 'and' ? 'not' : 'off' }
          : k,
      ),
    )
  const addKeyword = () =>
    setKeywords((items) => [...items, { id: Date.now(), value: '', status: 'and', or: false }])
  const addExcludedWord = () =>
    setExcludedWords((items) => [...items, { id: Date.now(), value: '' }])
  const cycleFilter = (key: string) =>
    setFilters((current) => ({
      ...current,
      [key]:
        current[key] === 'include' ? 'exclude' : current[key] === 'exclude' ? 'off' : 'include',
    }))

  const filterSections = [
    { key: 'type', title: 'Jenis wisata', options: CATEGORIES.map((c) => c.type) },
    { key: 'province', title: 'Provinsi', options: PROVINCES },
    {
      key: 'best_time',
      title: 'Waktu terbaik',
      options: ['Musim kemarau', 'Sepanjang tahun', 'Pagi / sore hari', 'Musim tertentu'],
    },
    {
      key: 'ticket',
      title: 'Kisaran tiket',
      options: ['Gratis', 'Di bawah Rp50.000', 'Rp50.000 ke atas'],
    },
    {
      key: 'popularity',
      title: 'Popularitas',
      options: ['sangat_populer', 'populer', 'tersembunyi'],
    },
  ]

  const onVsmSubmit = (e: FormEvent) => {
    e.preventDefault()
    setPage(1)
  }

  return (
    <main className="page-main">
      <div className="page-heading">
        <span className="eyebrow">Information Retrieval Engine · 146 Dokumen</span>
        <h1>Pencarian Destinasi</h1>
        <p>
          Pilih <strong>Vector Space Model (TF-IDF &amp; Cosine Similarity)</strong> untuk pencarian
          berbasis ranking relevansi atau <strong>Boolean Retrieval</strong> untuk pencarian berbasis
          filter dan operator logika.
        </p>
      </div>

      <div className={`search-layout ${method === 'vsm' ? 'vsm-layout' : ''}`}>
        {method === 'boolean' && (
          <aside className="filter-panel">
            <div className="filter-title">
              <div>
                <span className="eyebrow">Filter dataset</span>
                <h3>Filter Hasil</h3>
              </div>
              <button className="text-btn" onClick={() => setFilters({})}>
                Reset Filter
              </button>
            </div>
            <div className="filter-legend">
              <span>
                <i className="legend-check">
                  <Icon name="check" size={11} />
                </i>{' '}
                Sertakan (AND)
              </span>
              <span>
                <i className="legend-exclude">
                  <Icon name="close" size={11} />
                </i>{' '}
                Kecualikan (NOT)
              </span>
            </div>
            {filterSections.map((section) => (
              <div className="filter-group" key={section.key}>
                <h4>
                  {section.title} <span>{section.options.length}</span>
                </h4>
                <div
                  className={
                    section.key === 'province'
                      ? 'filter-options province-options'
                      : 'filter-options'
                  }
                >
                  {section.options.map((option) => {
                    const status = filters[`${section.key}:${option}`] || 'off'
                    return (
                      <button
                        className={`filter-option ${status}`}
                        key={option}
                        onClick={() => cycleFilter(`${section.key}:${option}`)}
                      >
                        <i>
                          {status === 'include' ? (
                            <Icon name="check" size={12} />
                          ) : status === 'exclude' ? (
                            <Icon name="close" size={12} />
                          ) : null}
                        </i>
                        <span>{option.replace('_', ' ')}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </aside>
        )}

        <div className="search-main">
          <section className="search-panel">
            <div className="method-tabs">
              <button
                className={method === 'vsm' ? 'active' : ''}
                onClick={() => setMethod('vsm')}
              >
                Vector Space Model (TF-IDF + Cosine)
              </button>
              <button
                className={method === 'boolean' ? 'active' : ''}
                onClick={() => setMethod('boolean')}
              >
                Boolean Retrieval (Operator &amp; Filter)
              </button>
            </div>

            {method === 'vsm' ? (
              <>
                <form className="input-with-button" onSubmit={onVsmSubmit}>
                  <Icon name="search" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Masukkan kata kunci wisata, misal: snorkeling terumbu karang raja ampat"
                    aria-label="Query VSM"
                  />
                  <button type="submit">Hitung VSM</button>
                </form>

                <div className="preset-row">
                  <span>Contoh query:</span>
                  {PRESET_VSM_QUERIES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={query === preset ? 'active' : ''}
                      onClick={() => setQuery(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <div className="vsm-result-count">
                  <span>Pilih Top-k Ranking</span>
                  <div>
                    {(['3', '5', '10', '20', 'all'] as const).map((value) => (
                      <button
                        type="button"
                        className={topK === value ? 'active' : ''}
                        onClick={() => setTopK(value)}
                        key={value}
                      >
                        {value === 'all' ? 'Semua' : `Top ${value}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="panel-toggles">
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => setShowPipeline(!showPipeline)}
                  >
                    {showPipeline ? '▾ Sembunyikan' : '▸ Tampilkan'} Preprocessing &amp; Vektor
                    Query
                  </button>
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => setShowRankTable(!showRankTable)}
                  >
                    {showRankTable ? '▾ Sembunyikan' : '▸ Tampilkan'} Tabel Ringkasan Top-k
                  </button>
                </div>

                {showPipeline && (
                  <div className="ir-inspector">
                    <div className="inspector-grid">
                      <div className="inspector-card">
                        <h4>Pipeline Preprocessing Query (5 Tahap)</h4>
                        <div className="pipeline-steps">
                          <div>
                            <small>1. Query Asli</small>
                            <code>{vsmResponse.queryPreprocess.original || '—'}</code>
                          </div>
                          <div>
                            <small>2. Case Folding &amp; Cleaning</small>
                            <code>{vsmResponse.queryPreprocess.cleaned || '—'}</code>
                          </div>
                          <div>
                            <small>3. Tokenisasi</small>
                            <div className="token-list">
                              {vsmResponse.queryPreprocess.tokens.length ? (
                                vsmResponse.queryPreprocess.tokens.map((t, i) => (
                                  <span key={`${t}-${i}`}>{t}</span>
                                ))
                              ) : (
                                <em>—</em>
                              )}
                            </div>
                          </div>
                          <div>
                            <small>4. Stopword Removal (Dibuang)</small>
                            <div className="token-list muted">
                              {vsmResponse.queryPreprocess.removedStopwords.length ? (
                                vsmResponse.queryPreprocess.removedStopwords.map((t, i) => (
                                  <span key={`${t}-${i}`}>{t}</span>
                                ))
                              ) : (
                                <em>Tidak ada stopword</em>
                              )}
                            </div>
                          </div>
                          <div>
                            <small>5. Stemming (Final Term Query)</small>
                            <div className="token-list">
                              {vsmResponse.queryPreprocess.stemMappings.length ? (
                                vsmResponse.queryPreprocess.stemMappings.map((m) => (
                                  <span className="matched" key={m.token}>
                                    {m.token === m.stem ? m.stem : `${m.token} → ${m.stem}`}
                                  </span>
                                ))
                              ) : (
                                <em>—</em>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="inspector-card">
                        <h4>
                          Vektor Query TF-IDF (||q|| = {vsmResponse.queryNorm.toFixed(4)})
                        </h4>
                        {vsmResponse.queryTerms.length ? (
                          <div className="table-scroll">
                            <table className="mini-table">
                              <thead>
                                <tr>
                                  <th>Term</th>
                                  <th>TF(q)</th>
                                  <th>df</th>
                                  <th>IDF</th>
                                  <th>W(q)</th>
                                </tr>
                              </thead>
                              <tbody>
                                {vsmResponse.queryTerms.map((qt) => (
                                  <tr key={qt.term}>
                                    <td>
                                      <code>{qt.term}</code>
                                    </td>
                                    <td>{qt.tf}</td>
                                    <td>{qt.df}</td>
                                    <td>{qt.idf.toFixed(4)}</td>
                                    <td>
                                      <strong>{qt.weight.toFixed(4)}</strong>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <p className="empty-inline">
                            Masukkan query untuk melihat pembobotan TF-IDF query.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {showRankTable && vsmResponse.results.length > 0 && (
                  <div className="rank-table-wrap">
                    <div className="rank-table-head">
                      <h4>
                        Ringkasan Ranking Top-{topK === 'all' ? vsmResponse.totalMatched : topK} (
                        {vsmResponse.results.length} dari {vsmResponse.totalMatched} dokumen cocok)
                      </h4>
                      <span>Rumus: Cosine = Dot(q,d) / (||q|| × ||d||)</span>
                    </div>
                    <div className="table-scroll">
                      <table className="mini-table">
                        <thead>
                          <tr>
                            <th>Rank</th>
                            <th>ID</th>
                            <th>Destinasi</th>
                            <th>Provinsi</th>
                            <th>q · d</th>
                            <th>||d||</th>
                            <th>Cosine Score</th>
                            <th>Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vsmResponse.results.map((r) => (
                            <tr key={r.doc.id}>
                              <td>
                                <strong>#{r.rank}</strong>
                              </td>
                              <td>{r.doc.id}</td>
                              <td>{r.doc.destination}</td>
                              <td>{r.doc.province}</td>
                              <td>{r.dotProduct.toFixed(4)}</td>
                              <td>{r.docNorm.toFixed(4)}</td>
                              <td>
                                <strong className="score-pill">{r.score.toFixed(4)}</strong>
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="text-btn"
                                  onClick={() =>
                                    setModalState({
                                      mode: 'vsm',
                                      item: r,
                                      corpusSize: vsmResponse.corpusSize,
                                      queryPreprocess: vsmResponse.queryPreprocess,
                                    })
                                  }
                                >
                                  Perhitungan
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="boolean-mode-switch">
                  <button
                    type="button"
                    className={booleanInputMode === 'builder' ? 'active' : ''}
                    onClick={() => setBooleanInputMode('builder')}
                  >
                    Builder Kata Kunci (Visual)
                  </button>
                  <button
                    type="button"
                    className={booleanInputMode === 'expression' ? 'active' : ''}
                    onClick={() => setBooleanInputMode('expression')}
                  >
                    Ekspresi Query Boolean (AND / OR / NOT)
                  </button>
                </div>

                {booleanInputMode === 'expression' ? (
                  <>
                    <div className="input-with-button">
                      <Icon name="search" />
                      <input
                        value={rawBooleanExpr}
                        onChange={(e) => setRawBooleanExpr(e.target.value)}
                        placeholder="Contoh: candi AND (yogyakarta OR tengah) NOT laut"
                        aria-label="Ekspresi Query Boolean"
                      />
                      <button type="button" onClick={() => setPage(1)}>
                        Evaluasi
                      </button>
                    </div>
                    <div className="preset-row">
                      <span>Contoh ekspresi:</span>
                      {PRESET_BOOLEAN_QUERIES.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          className={rawBooleanExpr === preset ? 'active' : ''}
                          onClick={() => setRawBooleanExpr(preset)}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="boolean-actions">
                      <span>Kata kunci (Klik kotak untuk ubah: ✓ AND · ✕ NOT)</span>
                      <button type="button" className="text-btn" onClick={addKeyword}>
                        + Tambah kata kunci
                      </button>
                    </div>
                    {keywords.length ? (
                      <div className="keyword-list">
                        {keywords.map((keyword) => (
                          <div className="keyword-row" key={keyword.id}>
                            <button
                              type="button"
                              className={`state-box ${keyword.status}`}
                              onClick={() => cycleKeyword(keyword.id)}
                              aria-label="Ubah status"
                            >
                              {keyword.status === 'and' ? (
                                <Icon name="check" size={16} />
                              ) : keyword.status === 'not' ? (
                                <Icon name="close" size={16} />
                              ) : null}
                            </button>
                            <input
                              value={keyword.value}
                              placeholder="Kata kunci"
                              onChange={(e) =>
                                setKeywords((items) =>
                                  items.map((k) =>
                                    k.id === keyword.id ? { ...k, value: e.target.value } : k,
                                  ),
                                )
                              }
                            />
                            <button
                              type="button"
                              className={`or-btn ${keyword.or ? 'active' : ''}`}
                              onClick={() =>
                                setKeywords((items) =>
                                  items.map((k) =>
                                    k.id === keyword.id ? { ...k, or: !k.or } : k,
                                  ),
                                )
                              }
                            >
                              OR
                            </button>
                            <button
                              type="button"
                              className="remove-keyword"
                              onClick={() =>
                                setKeywords((items) => items.filter((k) => k.id !== keyword.id))
                              }
                            >
                              <Icon name="close" size={17} />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <button type="button" className="add-first-keyword" onClick={addKeyword}>
                        + Tambahkan kata kunci
                      </button>
                    )}

                    <div className="excluded-block">
                      <div className="boolean-actions">
                        <span>Kata yang dikecualikan (NOT)</span>
                        <button type="button" className="text-btn" onClick={addExcludedWord}>
                          + Tambah kata
                        </button>
                      </div>
                      {excludedWords.length ? (
                        <div className="keyword-list">
                          {excludedWords.map((word) => (
                            <div className="keyword-row excluded-row" key={word.id}>
                              <span className="not-badge">NOT</span>
                              <input
                                value={word.value}
                                placeholder="Kata yang tidak boleh muncul"
                                onChange={(e) =>
                                  setExcludedWords((items) =>
                                    items.map((item) =>
                                      item.id === word.id
                                        ? { ...item, value: e.target.value }
                                        : item,
                                    ),
                                  )
                                }
                              />
                              <button
                                type="button"
                                className="remove-keyword"
                                onClick={() =>
                                  setExcludedWords((items) =>
                                    items.filter((item) => item.id !== word.id),
                                  )
                                }
                              >
                                <Icon name="close" size={17} />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="add-first-keyword exclude"
                          onClick={addExcludedWord}
                        >
                          + Tambahkan kata yang dikecualikan
                        </button>
                      )}
                    </div>
                  </>
                )}

                <div className="vsm-result-count">
                  <span>Batas hasil (Top-k)</span>
                  <div>
                    {(['3', '5', '10', '20', 'all'] as const).map((value) => (
                      <button
                        type="button"
                        className={topK === value ? 'active' : ''}
                        onClick={() => setTopK(value)}
                        key={value}
                      >
                        {value === 'all' ? 'Semua' : `Top ${value}`}
                      </button>
                    ))}
                  </div>
                </div>

                {booleanResponse.parseError ? (
                  <p className="form-error" style={{ marginTop: 14 }}>
                    {booleanResponse.parseError}
                  </p>
                ) : (
                  <div className="query-preview">
                    <small>Query Boolean &amp; Posting Inverted Index</small>
                    <code>{booleanResponse.expression}</code>
                    {booleanResponse.termPostings.length > 0 && (
                      <div className="token-list" style={{ marginTop: 8 }}>
                        {booleanResponse.termPostings.map((tp) => (
                          <span key={tp.stem}>
                            {tp.rawTerm} → stem: {tp.stem} (df={tp.df})
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </section>

          <section className="results">
            <div className="results-head">
              <div>
                <span className="eyebrow">Hasil pencarian</span>
                <h2>
                  {activeResultsCount} ditampilkan{' '}
                  {totalMatchedCount > activeResultsCount && (
                    <small className="total-sub">(dari {totalMatchedCount} cocok)</small>
                  )}
                </h2>
              </div>
              <p>
                {method === 'vsm'
                  ? 'Diurutkan berdasarkan Cosine Similarity tertinggi (TF-IDF).'
                  : 'Exact matching menggunakan Inverted Index + Filter Metadata.'}
              </p>
            </div>

            {method === 'vsm' ? (
              visibleVsm.length ? (
                <div className="result-list">
                  {visibleVsm.map((result) => (
                    <article className="result-card" key={result.doc.id}>
                      <span className="rank">{result.rank}</span>
                      <SafeImage src={result.doc.image} alt={result.doc.destination} />
                      <div className="result-copy">
                        <div className="result-labels">
                          <span>#{result.doc.id}</span>
                          <span>{result.doc.type}</span>
                          <span>{result.doc.province}</span>
                          <span>{result.doc.popularity.replace('_', ' ')}</span>
                        </div>
                        <h3>{result.doc.destination}</h3>
                        <p>{result.doc.description}</p>
                        <div className="matched-inline">
                          {result.matchedTerms.slice(0, 5).map((mt) => (
                            <span key={mt.term}>
                              {mt.term} (tf={mt.docTf})
                            </span>
                          ))}
                        </div>
                        <div className="card-action-row">
                          <button
                            className="detail-link"
                            onClick={() => navigate(`/destinasi/${result.doc.slug}`)}
                          >
                            Lihat Detail <Icon name="arrow" size={16} />
                          </button>
                          <button
                            className="calc-btn"
                            onClick={() =>
                              setModalState({
                                mode: 'vsm',
                                item: result,
                                corpusSize: vsmResponse.corpusSize,
                                queryPreprocess: vsmResponse.queryPreprocess,
                              })
                            }
                          >
                            <Icon name="calc" size={15} /> Lihat Perhitungan TF-IDF
                          </button>
                        </div>
                      </div>
                      <div className="score">
                        <strong>{result.score.toFixed(4)}</strong>
                        <small>Cosine Similarity</small>
                        <i>
                          <span style={{ width: `${Math.min(100, result.score * 100)}%` }} />
                        </i>
                      </div>
                      <button
                        className={`favorite-result ${favorites.includes(result.doc.id) ? 'saved' : ''}`}
                        onClick={() => toggleFavorite(result.doc.id)}
                        aria-label="Simpan favorit"
                      >
                        <Icon name="heart" />
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Belum ada dokumen yang cocok"
                  copy="Masukkan kata kunci wisata (misalnya: snorkeling, candi, bromo, kuliner) untuk menghitung Cosine Similarity."
                  action="Gunakan Contoh Query"
                  onClick={() => setQuery(PRESET_VSM_QUERIES[0])}
                />
              )
            ) : visibleBoolean.length ? (
              <div className="result-list">
                {visibleBoolean.map((result) => (
                  <article className="result-card" key={result.doc.id}>
                    <SafeImage src={result.doc.image} alt={result.doc.destination} />
                    <div className="result-copy">
                      <div className="result-labels">
                        <span>#{result.doc.id}</span>
                        <span>{result.doc.type}</span>
                        <span>{result.doc.province}</span>
                        <span>{result.doc.ticket_range}</span>
                      </div>
                      <h3>{result.doc.destination}</h3>
                      <p>{result.doc.description}</p>
                      {(result.matchedTerms.length > 0 || result.filterSummary.length > 0) && (
                        <div className="matched-inline">
                          {result.matchedTerms.map((t) => (
                            <span key={t}>term:{t} ✓</span>
                          ))}
                          {result.filterSummary.map((f) => (
                            <span key={f}>{f}</span>
                          ))}
                        </div>
                      )}
                      <div className="card-action-row">
                        <button
                          className="detail-link"
                          onClick={() => navigate(`/destinasi/${result.doc.slug}`)}
                        >
                          Lihat Detail <Icon name="arrow" size={16} />
                        </button>
                        <button
                          className="calc-btn"
                          onClick={() =>
                            setModalState({
                              mode: 'boolean',
                              item: result,
                              response: booleanResponse,
                            })
                          }
                        >
                          <Icon name="calc" size={15} /> Lihat Jejak Boolean
                        </button>
                      </div>
                    </div>
                    <div className="score boolean-badge">
                      <strong>TRUE</strong>
                      <small>Boolean Match</small>
                    </div>
                    <button
                      className={`favorite-result ${favorites.includes(result.doc.id) ? 'saved' : ''}`}
                      onClick={() => toggleFavorite(result.doc.id)}
                      aria-label="Simpan favorit"
                    >
                      <Icon name="heart" />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState
                title="Destinasi belum ditemukan"
                copy="Coba ubah ekspresi Boolean atau longgarkan filter pencarian."
                action="Reset Pencarian"
                onClick={() => {
                  setFilters({})
                  setRawBooleanExpr('')
                  setKeywords([])
                  setExcludedWords([])
                }}
              />
            )}

            {pages > 1 && <Pagination page={currentPage} pages={pages} setPage={setPage} />}
          </section>
        </div>
      </div>

      <CalculationModal state={modalState} onClose={() => setModalState(null)} />
    </main>
  )
}

function Pagination({
  page,
  pages,
  setPage,
}: {
  page: number
  pages: number
  setPage: (page: number) => void
}) {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Sebelumnya
      </button>
      {Array.from({ length: pages }, (_, i) => (
        <button
          className={page === i + 1 ? 'active' : ''}
          onClick={() => setPage(i + 1)}
          key={i}
        >
          {i + 1}
        </button>
      ))}
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>
        Berikutnya
      </button>
    </div>
  )
}
