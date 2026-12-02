import { useMemo, useState } from 'react'
import { Icon } from '../components/Icons'
import { DESTINATION_BY_ID, destinations } from '../data/destinations'
import { IndolensIR } from '../ir/engine'
import {
  BENCHMARK_QUERIES,
  evaluateBenchmark,
  evaluateCustomQuery,
} from '../ir/evaluation'

const pct = (v: number) => `${(v * 100).toFixed(1)}%`
const dec = (v: number) => v.toFixed(4)

export function EvaluationPage({
  engine,
  navigate,
}: {
  engine: IndolensIR
  navigate: (path: string) => void
}) {
  const [k, setK] = useState<number>(10)
  const [selectedId, setSelectedId] = useState<string>('Q1')
  const [inspectModel, setInspectModel] = useState<'vsm' | 'boolean'>('vsm')

  // Interactive Custom Query Evaluator state
  const [customVsmQuery, setCustomVsmQuery] = useState('danau kawah pemandangan gunung')
  const [customBoolQuery, setCustomBoolQuery] = useState('danau AND (kawah OR gunung)')
  const [customRelevantIds, setCustomRelevantIds] = useState<number[]>([7, 45, 76, 108, 123, 139])
  const [pickerFilter, setPickerFilter] = useState('')

  const summary = useMemo(() => evaluateBenchmark(engine, k, BENCHMARK_QUERIES), [engine, k])
  const selectedEval =
    summary.perQuery.find((item) => item.query.id === selectedId) || summary.perQuery[0]

  const activeMetrics =
    inspectModel === 'vsm' ? selectedEval.vsm : selectedEval.boolean

  const customEval = useMemo(
    () => evaluateCustomQuery(engine, customVsmQuery, customBoolQuery, customRelevantIds, k),
    [engine, customVsmQuery, customBoolQuery, customRelevantIds, k],
  )

  const filteredPickerDocs = useMemo(() => {
    const q = pickerFilter.trim().toLowerCase()
    const list = q
      ? destinations.filter(
          (d) =>
            d.destination.toLowerCase().includes(q) ||
            d.province.toLowerCase().includes(q) ||
            String(d.id) === q,
        )
      : destinations.slice(0, 24)
    return list.slice(0, 24)
  }, [pickerFilter])

  const toggleCustomRelevant = (id: number) => {
    setCustomRelevantIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return (
    <main className="page-main">
      <div className="page-heading">
        <span className="eyebrow">Verifiable IR Evaluation · {engine.corpusSize} Dokumen</span>
        <h1>Evaluasi Retrieval</h1>
        <p>
          Perbandingan terukur antara <strong>Vector Space Model (TF-IDF + Cosine)</strong> dan{' '}
          <strong>Boolean Retrieval</strong> menggunakan 10 query uji terkurasi beserta Ground
          Truth yang dapat diverifikasi langsung.
        </p>
      </div>

      <div className="eval-shell">
        <section className="eval-toolbar">
          <div>
            <strong>Cutoff Ranking (Top-k)</strong>
            <p>Ubah nilai k untuk melihat perubahan Precision@k, Recall@k, F1@k, MAP, dan MRR.</p>
          </div>
          <div className="k-buttons">
            {[3, 5, 10, 15, 20].map((val) => (
              <button
                key={val}
                className={k === val ? 'active' : ''}
                onClick={() => setK(val)}
              >
                k = {val}
              </button>
            ))}
          </div>
        </section>

        <section className="eval-compare-grid">
          <div className="eval-summary-card primary">
            <div className="eval-card-head">
              <span className="eyebrow">Model 1 · Ranked Retrieval</span>
              <h2>Vector Space Model (Top-{k})</h2>
            </div>
            <div className="metric-grid">
              <div>
                <small>MAP (Mean Avg Precision)</small>
                <strong>{dec(summary.vsmAggregate.map)}</strong>
              </div>
              <div>
                <small>MRR (Mean Reciprocal Rank)</small>
                <strong>{dec(summary.vsmAggregate.mrr)}</strong>
              </div>
              <div>
                <small>Mean Precision@{k}</small>
                <strong>{pct(summary.vsmAggregate.meanPrecision)}</strong>
              </div>
              <div>
                <small>Mean Recall@{k}</small>
                <strong>{pct(summary.vsmAggregate.meanRecall)}</strong>
              </div>
              <div>
                <small>Mean F1-Score@{k}</small>
                <strong>{pct(summary.vsmAggregate.meanF1)}</strong>
              </div>
            </div>
          </div>

          <div className="eval-summary-card">
            <div className="eval-card-head">
              <span className="eyebrow">Model 2 · Exact Matching</span>
              <h2>Boolean Retrieval (Full Set)</h2>
            </div>
            <div className="metric-grid">
              <div>
                <small>Mean Precision</small>
                <strong>{pct(summary.booleanAggregate.meanPrecision)}</strong>
              </div>
              <div>
                <small>Mean Recall</small>
                <strong>{pct(summary.booleanAggregate.meanRecall)}</strong>
              </div>
              <div>
                <small>Mean F1-Score</small>
                <strong>{pct(summary.booleanAggregate.meanF1)}</strong>
              </div>
              <div>
                <small>Jumlah Query Uji</small>
                <strong>{summary.perQuery.length} Query</strong>
              </div>
              <div>
                <small>Korpus Uji</small>
                <strong>{summary.corpusSize} Dokumen</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="eval-panel">
          <div className="eval-panel-head">
            <div>
              <span className="eyebrow">Hasil Per Query (Q1–Q10)</span>
              <h2>Tabel Evaluasi Benchmark</h2>
            </div>
            <p>Klik baris query mana saja untuk menginspeksi Ground Truth &amp; Confusion Matrix.</p>
          </div>
          <div className="table-scroll">
            <table className="eval-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Skenario Query</th>
                  <th>Rel</th>
                  <th>VSM P@{k}</th>
                  <th>VSM R@{k}</th>
                  <th>VSM F1@{k}</th>
                  <th>VSM AP</th>
                  <th>Bool P</th>
                  <th>Bool R</th>
                  <th>Bool F1</th>
                </tr>
              </thead>
              <tbody>
                {summary.perQuery.map((row) => (
                  <tr
                    key={row.query.id}
                    className={row.query.id === selectedEval.query.id ? 'selected' : ''}
                    onClick={() => setSelectedId(row.query.id)}
                  >
                    <td>
                      <strong>{row.query.id}</strong>
                    </td>
                    <td>
                      <div className="q-cell">
                        <b>{row.query.title}</b>
                        <code>{row.query.vsmQuery}</code>
                      </div>
                    </td>
                    <td>{row.query.relevantIds.length}</td>
                    <td>{pct(row.vsm.precision)}</td>
                    <td>{pct(row.vsm.recall)}</td>
                    <td>{pct(row.vsm.f1)}</td>
                    <td>
                      <strong>{dec(row.vsm.averagePrecision)}</strong>
                    </td>
                    <td>{pct(row.boolean.precision)}</td>
                    <td>{pct(row.boolean.recall)}</td>
                    <td>{pct(row.boolean.f1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="eval-panel">
          <div className="eval-inspector-head">
            <div>
              <span className="eyebrow">Audit &amp; Verifikasi {selectedEval.query.id}</span>
              <h2>{selectedEval.query.title}</h2>
              <p>{selectedEval.query.rationale}</p>
            </div>
            <div className="eval-inspector-actions">
              <div className="mini-switch">
                <button
                  className={inspectModel === 'vsm' ? 'active' : ''}
                  onClick={() => setInspectModel('vsm')}
                >
                  Inspect VSM (Top-{k})
                </button>
                <button
                  className={inspectModel === 'boolean' ? 'active' : ''}
                  onClick={() => setInspectModel('boolean')}
                >
                  Inspect Boolean
                </button>
              </div>
              <button
                className="primary-btn compact"
                onClick={() => {
                  const q =
                    inspectModel === 'vsm'
                      ? selectedEval.query.vsmQuery
                      : selectedEval.query.booleanQuery
                  navigate(`/pencarian?method=${inspectModel}&q=${encodeURIComponent(q)}`)
                }}
              >
                Jalankan di Pencarian <Icon name="arrow" size={14} />
              </button>
            </div>
          </div>

          <div className="query-dual-box">
            <div>
              <small>Query VSM</small>
              <code>{selectedEval.query.vsmQuery}</code>
            </div>
            <div>
              <small>Query Boolean</small>
              <code>{selectedEval.query.booleanQuery}</code>
            </div>
          </div>

          <div className="confusion-grid">
            <div className="cm-card tp">
              <small>True Positive (TP)</small>
              <strong>{activeMetrics.tp}</strong>
              <span>Relevan &amp; Terambil</span>
            </div>
            <div className="cm-card fp">
              <small>False Positive (FP)</small>
              <strong>{activeMetrics.fp}</strong>
              <span>Tidak Relevan tapi Terambil</span>
            </div>
            <div className="cm-card fn">
              <small>False Negative (FN)</small>
              <strong>{activeMetrics.fn}</strong>
              <span>Relevan tapi Tidak Terambil</span>
            </div>
            <div className="cm-card tn">
              <small>True Negative (TN)</small>
              <strong>{activeMetrics.tn}</strong>
              <span>Tidak Relevan &amp; Tidak Terambil</span>
            </div>
          </div>

          <div className="formula-proof-row">
            <span>
              Precision = {activeMetrics.tp} / ({activeMetrics.tp} + {activeMetrics.fp}) ={' '}
              <b>{pct(activeMetrics.precision)}</b>
            </span>
            <span>
              Recall = {activeMetrics.tp} / ({activeMetrics.tp} + {activeMetrics.fn}) ={' '}
              <b>{pct(activeMetrics.recall)}</b>
            </span>
            <span>
              F1 = <b>{pct(activeMetrics.f1)}</b>
            </span>
            <span>
              AP = <b>{dec(activeMetrics.averagePrecision)}</b>
            </span>
            <span>
              RR = <b>{dec(activeMetrics.reciprocalRank)}</b>
            </span>
          </div>

          <div className="doc-audit-grid">
            <div className="doc-audit-box">
              <h4>True Positives — Relevan &amp; Ditemukan ({activeMetrics.tpIds.length})</h4>
              <div className="audit-chips">
                {activeMetrics.tpIds.length ? (
                  activeMetrics.tpIds.map((id) => (
                    <button
                      key={id}
                      className="chip tp"
                      onClick={() => {
                        const d = DESTINATION_BY_ID.get(id)
                        if (d) navigate(`/destinasi/${d.slug}`)
                      }}
                    >
                      #{id} {DESTINATION_BY_ID.get(id)?.destination}
                    </button>
                  ))
                ) : (
                  <em>Tidak ada TP</em>
                )}
              </div>
            </div>

            <div className="doc-audit-box">
              <h4>False Positives — Non-Relevan Terambil ({activeMetrics.fpIds.length})</h4>
              <div className="audit-chips">
                {activeMetrics.fpIds.length ? (
                  activeMetrics.fpIds.map((id) => (
                    <button
                      key={id}
                      className="chip fp"
                      onClick={() => {
                        const d = DESTINATION_BY_ID.get(id)
                        if (d) navigate(`/destinasi/${d.slug}`)
                      }}
                    >
                      #{id} {DESTINATION_BY_ID.get(id)?.destination}
                    </button>
                  ))
                ) : (
                  <em>0 False Positive (Precision 100%)</em>
                )}
              </div>
            </div>

            <div className="doc-audit-box">
              <h4>False Negatives — Relevan Belum Terambil ({activeMetrics.fnIds.length})</h4>
              <div className="audit-chips">
                {activeMetrics.fnIds.length ? (
                  activeMetrics.fnIds.map((id) => (
                    <button
                      key={id}
                      className="chip fn"
                      onClick={() => {
                        const d = DESTINATION_BY_ID.get(id)
                        if (d) navigate(`/destinasi/${d.slug}`)
                      }}
                    >
                      #{id} {DESTINATION_BY_ID.get(id)?.destination}
                    </button>
                  ))
                ) : (
                  <em>0 False Negative (Recall 100%)</em>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="eval-panel">
          <div className="eval-panel-head">
            <div>
              <span className="eyebrow">Simulator Uji Kustom</span>
              <h2>Uji Query &amp; Ground Truth Sendiri</h2>
            </div>
            <p>
              Masukkan query bebas, tentukan dokumen Ground Truth yang dianggap relevan, dan lihat
              evaluasi Precision, Recall, F1, dan AP secara real-time.
            </p>
          </div>

          <div className="custom-eval-inputs">
            <label>
              Query VSM
              <input
                value={customVsmQuery}
                onChange={(e) => setCustomVsmQuery(e.target.value)}
                placeholder="Contoh: danau kawah pemandangan gunung"
              />
            </label>
            <label>
              Query Boolean
              <input
                value={customBoolQuery}
                onChange={(e) => setCustomBoolQuery(e.target.value)}
                placeholder="Contoh: danau AND (kawah OR gunung)"
              />
            </label>
          </div>

          <div className="custom-gt-picker">
            <div className="custom-gt-head">
              <span>
                Dokumen Ground Truth Terpilih ({customRelevantIds.length} dokumen):
              </span>
              <input
                value={pickerFilter}
                onChange={(e) => setPickerFilter(e.target.value)}
                placeholder="Cari destinasi atau ID untuk ditambah/hapus dari ground truth..."
              />
            </div>
            <div className="picker-chips">
              {filteredPickerDocs.map((d) => {
                const selected = customRelevantIds.includes(d.id)
                return (
                  <button
                    key={d.id}
                    type="button"
                    className={selected ? 'chip tp' : 'chip'}
                    onClick={() => toggleCustomRelevant(d.id)}
                  >
                    {selected ? '✓ ' : '+ '}#{d.id} {d.destination}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="eval-compare-grid" style={{ marginTop: 18 }}>
            <div className="eval-summary-card primary">
              <h3>Hasil Uji Kustom — VSM (Top-{k})</h3>
              <div className="metric-grid">
                <div>
                  <small>Precision@{k}</small>
                  <strong>{pct(customEval.vsm.precision)}</strong>
                </div>
                <div>
                  <small>Recall@{k}</small>
                  <strong>{pct(customEval.vsm.recall)}</strong>
                </div>
                <div>
                  <small>F1-Score</small>
                  <strong>{pct(customEval.vsm.f1)}</strong>
                </div>
                <div>
                  <small>AP</small>
                  <strong>{dec(customEval.vsm.averagePrecision)}</strong>
                </div>
                <div>
                  <small>TP / FP / FN</small>
                  <strong>
                    {customEval.vsm.tp} / {customEval.vsm.fp} / {customEval.vsm.fn}
                  </strong>
                </div>
              </div>
            </div>
            <div className="eval-summary-card">
              <h3>Hasil Uji Kustom — Boolean</h3>
              <div className="metric-grid">
                <div>
                  <small>Precision</small>
                  <strong>{pct(customEval.boolean.precision)}</strong>
                </div>
                <div>
                  <small>Recall</small>
                  <strong>{pct(customEval.boolean.recall)}</strong>
                </div>
                <div>
                  <small>F1-Score</small>
                  <strong>{pct(customEval.boolean.f1)}</strong>
                </div>
                <div>
                  <small>Terambil</small>
                  <strong>{customEval.booleanMatchedIds.length} dok</strong>
                </div>
                <div>
                  <small>TP / FP / FN</small>
                  <strong>
                    {customEval.boolean.tp} / {customEval.boolean.fp} / {customEval.boolean.fn}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
