import { BooleanResultItem, BooleanSearchResponse, VsmResultItem } from '../ir/engine'
import { PreprocessResult } from '../ir/preprocessing'
import { Icon } from './Icons'

export type CalculationModalState =
  | {
      mode: 'vsm'
      item: VsmResultItem
      corpusSize: number
      queryPreprocess: PreprocessResult
    }
  | {
      mode: 'boolean'
      item: BooleanResultItem
      response: BooleanSearchResponse
    }
  | null

export function CalculationModal({
  state,
  onClose,
}: {
  state: CalculationModalState
  onClose: () => void
}) {
  if (!state) return null

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="calc-modal"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Detail Perhitungan Information Retrieval"
      >
        <div className="calc-modal-header">
          <div>
            <span className="eyebrow">
              {state.mode === 'vsm'
                ? 'Perhitungan TF-IDF & Cosine Similarity'
                : 'Jejak Pencocokan Boolean Retrieval'}
            </span>
            <h2>
              #{state.item.doc.id} — {state.item.doc.destination}
            </h2>
            <p>
              {state.item.doc.province} · Kategori {state.item.doc.type}
            </p>
          </div>
          <button className="modal-close static" onClick={onClose} aria-label="Tutup">
            <Icon name="close" />
          </button>
        </div>

        <div className="calc-modal-body">
          {state.mode === 'vsm' ? (
            <>
              <div className="calc-formula-banner">
                <div>
                  <small>Rumus Pembobotan &amp; Kemiripan</small>
                  <code>
                    IDF(t) = log10((N + 1) / df(t)) | W(t,d) = TF(t,d) × IDF(t) | Cosine(q,d) =
                    (q · d) / (||q|| × ||d||)
                  </code>
                </div>
                <div className="calc-final-badge">
                  <small>Rank #{state.item.rank}</small>
                  <strong>{state.item.score.toFixed(4)}</strong>
                </div>
              </div>

              <section className="calc-section">
                <h3>1. Tahap Preprocessing Query &amp; Dokumen</h3>
                <div className="prep-compare-grid">
                  <div className="prep-box">
                    <h4>Query Pengguna</h4>
                    <div className="prep-row">
                      <span>Asli:</span>
                      <code>{state.queryPreprocess.original || '-'}</code>
                    </div>
                    <div className="prep-row">
                      <span>Case Folding &amp; Cleaning:</span>
                      <code>{state.queryPreprocess.cleaned || '-'}</code>
                    </div>
                    <div className="prep-row">
                      <span>Stopword Dihapus:</span>
                      <div className="token-list muted">
                        {state.queryPreprocess.removedStopwords.length
                          ? state.queryPreprocess.removedStopwords.map((t, i) => (
                              <span key={`${t}-${i}`}>{t}</span>
                            ))
                          : <em>Tidak ada</em>}
                      </div>
                    </div>
                    <div className="prep-row">
                      <span>Hasil Stemming ({state.queryPreprocess.stems.length} term):</span>
                      <div className="token-list">
                        {state.queryPreprocess.stemMappings.map((m) => (
                          <span key={m.token}>
                            {m.token === m.stem ? m.stem : `${m.token} → ${m.stem}`}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="prep-box">
                    <h4>Dokumen #{state.item.doc.id}</h4>
                    <div className="prep-row">
                      <span>Total Token Awal:</span>
                      <code>{state.item.docPreprocess.tokens.length} token</code>
                    </div>
                    <div className="prep-row">
                      <span>Stopword Dihapus:</span>
                      <code>{state.item.docPreprocess.removedStopwords.length} kata</code>
                    </div>
                    <div className="prep-row">
                      <span>Term Stemmed Cocok dengan Query:</span>
                      <div className="token-list">
                        {state.item.matchedTerms.map((t) => (
                          <span className="matched" key={t.term}>
                            {t.term} (tf={t.docTf})
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="prep-row">
                      <span>Contoh Stemming Dokumen:</span>
                      <div className="token-list">
                        {state.item.docPreprocess.stemMappings
                          .filter((m) => m.token !== m.stem)
                          .slice(0, 10)
                          .map((m) => (
                            <span key={m.token}>
                              {m.token} → {m.stem}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="calc-section">
                <h3>2. Tabel Perhitungan TF-IDF (N = {state.corpusSize} dokumen)</h3>
                <div className="table-scroll">
                  <table className="calc-table">
                    <thead>
                      <tr>
                        <th>Term (Stem)</th>
                        <th>TF(q)</th>
                        <th>TF(d)</th>
                        <th>df(t)</th>
                        <th>IDF(t)</th>
                        <th>W(q)</th>
                        <th>W(d)</th>
                        <th>W(q) × W(d)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.item.matchedTerms.map((row) => (
                        <tr key={row.term}>
                          <td>
                            <code>{row.term}</code>
                          </td>
                          <td>{row.queryTf}</td>
                          <td>{row.docTf}</td>
                          <td>{row.df}</td>
                          <td>{row.idf.toFixed(4)}</td>
                          <td>{row.queryWeight.toFixed(4)}</td>
                          <td>{row.docWeight.toFixed(4)}</td>
                          <td>
                            <strong>{row.product.toFixed(4)}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan={7}>
                          <strong>Total Dot Product (q · d)</strong>
                        </td>
                        <td>
                          <strong>{state.item.dotProduct.toFixed(4)}</strong>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </section>

              <section className="calc-section">
                <h3>3. Perhitungan Panjang Vektor &amp; Cosine Similarity</h3>
                <div className="cosine-steps">
                  <div className="cosine-step-card">
                    <small>Dot Product (q · d)</small>
                    <strong>{state.item.dotProduct.toFixed(4)}</strong>
                    <span>Penjumlahan seluruh W(q) × W(d)</span>
                  </div>
                  <div className="cosine-step-card">
                    <small>Panjang Vektor Query ||q||</small>
                    <strong>{state.item.queryNorm.toFixed(4)}</strong>
                    <span>√(∑ W(t, q)²)</span>
                  </div>
                  <div className="cosine-step-card">
                    <small>Panjang Vektor Dokumen ||d||</small>
                    <strong>{state.item.docNorm.toFixed(4)}</strong>
                    <span>√(∑ W(t, d)²) dari seluruh term dokumen</span>
                  </div>
                  <div className="cosine-step-card highlight">
                    <small>Cosine Similarity Akhir</small>
                    <strong>{state.item.score.toFixed(4)}</strong>
                    <span>
                      {state.item.dotProduct.toFixed(4)} / ({state.item.queryNorm.toFixed(4)} ×{' '}
                      {state.item.docNorm.toFixed(4)})
                    </span>
                  </div>
                </div>

                <div className="top-doc-terms">
                  <small>
                    Term dengan bobot TF-IDF tertinggi pada Dokumen #{state.item.doc.id} (pembentuk
                    ||d||):
                  </small>
                  <div className="token-list">
                    {state.item.topDocTerms.map((t) => (
                      <span key={t.term}>
                        {t.term}: tf={t.tf}, w={t.weight.toFixed(3)}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="calc-section">
                <h3>1. Ekspresi Query &amp; Filter Aktif</h3>
                <div className="query-preview">
                  <small>Ekspresi Boolean yang Dievaluasi</small>
                  <code>{state.response.expression}</code>
                </div>
                <div className="prep-compare-grid" style={{ marginTop: 14 }}>
                  <div className="prep-box">
                    <h4>Term Positif Terpenuhi</h4>
                    <div className="token-list">
                      {state.item.matchedTerms.length ? (
                        state.item.matchedTerms.map((t) => (
                          <span className="matched" key={t}>
                            {t} ✓
                          </span>
                        ))
                      ) : (
                        <em>Berdasarkan filter metadata</em>
                      )}
                    </div>
                  </div>
                  <div className="prep-box">
                    <h4>Filter Metadata Cocok</h4>
                    <div className="token-list">
                      {state.item.filterSummary.length ? (
                        state.item.filterSummary.map((f) => (
                          <span className="matched" key={f}>
                            {f}
                          </span>
                        ))
                      ) : (
                        <em>Tidak ada filter atribut aktif</em>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              <section className="calc-section">
                <h3>2. Inverted Index &amp; Token Stem Dokumen</h3>
                <div className="prep-box">
                  <div className="prep-row">
                    <span>Term Stem Dokumen ({state.item.docPreprocess.stems.length} token):</span>
                    <div className="token-list">
                      {Array.from(new Set(state.item.docPreprocess.stems))
                        .slice(0, 28)
                        .map((s) => (
                          <span
                            key={s}
                            className={state.item.matchedTerms.includes(s) ? 'matched' : ''}
                          >
                            {s}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
