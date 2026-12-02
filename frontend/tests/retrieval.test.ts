import assert from 'node:assert/strict'
import test from 'node:test'
import { destinations } from '../src/data/destinations.ts'
import { IndolensIR } from '../src/ir/engine.ts'
import { BENCHMARK_QUERIES, evaluateBenchmark } from '../src/ir/evaluation.ts'
import { preprocessText } from '../src/ir/preprocessing.ts'

const engine = new IndolensIR(destinations)

test('Dataset memuat seluruh 146 destinasi dari LorthGyu/indonesian-tourism', () => {
  assert.equal(destinations.length, 146)
  assert.equal(engine.corpusSize, 146)
  assert.ok(engine.vocabularySize > 1000, `Expected vocabulary > 1000, got ${engine.vocabularySize}`)
})

test('Preprocessing menjalankan 5 tahap (case folding, cleaning, tokenisasi, stopword removal, stemming)', () => {
  const res = preprocessText('Menyelam di Terumbu Karang Raja Ampat yang Indah Banget! Rp50.000')
  assert.equal(res.caseFolded, 'menyelam di terumbu karang raja ampat yang indah banget! rp50.000')
  assert.ok(res.removedStopwords.includes('di'))
  assert.ok(res.removedStopwords.includes('yang'))
  assert.ok(res.removedStopwords.includes('banget'))
  assert.ok(res.stems.includes('selam'), `Expected stem "selam", got ${res.stems.join(', ')}`)
  assert.ok(res.stems.includes('karang'))
  assert.ok(res.stems.includes('raja'))
  assert.ok(res.stems.includes('ampat'))
  assert.ok(res.stems.includes('indah'))
})

test('Boolean Retrieval mendukung operator AND, OR, NOT, tanda kurung, dan filter metadata', () => {
  const res1 = engine.searchBoolean({
    rawExpression: 'candi AND (yogyakarta OR tengah) NOT laut',
  })
  assert.equal(res1.parseError, null)
  assert.ok(res1.totalMatched >= 3)
  assert.ok(res1.allMatched.some((r) => r.doc.id === 56)) // Candi Borobudur
  assert.ok(res1.allMatched.some((r) => r.doc.id === 57)) // Candi Prambanan

  // "pegunungan" di deskripsi Borobudur distem menjadi "gunung", sehingga NOT gunung mengecualikannya
  const resExcludeStem = engine.searchBoolean({
    rawExpression: 'candi AND tengah NOT gunung',
  })
  assert.ok(!resExcludeStem.allMatched.some((r) => r.doc.id === 56))

  const res2 = engine.searchBoolean({
    filters: {
      'type:kuliner': 'include',
      'province:DI Yogyakarta': 'include',
    },
  })
  assert.equal(res2.totalMatched, 2)
  assert.deepEqual(
    res2.allMatched.map((r) => r.doc.id).sort((a, b) => a - b),
    [72, 73],
  )
})

test('VSM menghitung TF-IDF dan Cosine Similarity secara eksak dan mengurutkan Top-k', () => {
  const top5 = engine.searchVSM('snorkeling terumbu karang raja ampat', 5)
  assert.equal(top5.results.length, 5)
  assert.ok(top5.totalMatched >= 5)

  // Verify descending Cosine Similarity order
  for (let i = 1; i < top5.results.length; i++) {
    assert.ok(top5.results[i - 1].score >= top5.results[i].score)
    assert.equal(top5.results[i].rank, i + 1)
  }

  // Verify exact mathematical identity: score === dotProduct / (queryNorm * docNorm)
  for (const item of top5.results) {
    const manualDot = item.matchedTerms.reduce((acc, t) => acc + t.queryWeight * t.docWeight, 0)
    assert.ok(Math.abs(manualDot - item.dotProduct) < 1e-12)
    const manualCosine = manualDot / (item.queryNorm * item.docNorm)
    assert.ok(Math.abs(manualCosine - item.score) < 1e-12)
    assert.ok(item.score > 0 && item.score <= 1.0000001)
  }

  // Raja Ampat (id 143) should rank #1 for "snorkeling terumbu karang raja ampat"
  assert.equal(top5.results[0].doc.id, 143)
})

test('Evaluasi retrieval benchmark menghasilkan metrik Precision, Recall, F1, MAP, MRR yang valid', () => {
  const summary = evaluateBenchmark(engine, 10, BENCHMARK_QUERIES)
  assert.equal(summary.perQuery.length, 10)
  assert.ok(summary.vsmAggregate.map > 0.5, `Expected MAP > 0.5, got ${summary.vsmAggregate.map}`)
  assert.ok(summary.vsmAggregate.mrr > 0.7, `Expected MRR > 0.7, got ${summary.vsmAggregate.mrr}`)
  assert.ok(summary.vsmAggregate.meanPrecision > 0.4)
  for (const q of summary.perQuery) {
    assert.equal(q.vsm.tp + q.vsm.fp, q.vsm.retrievedCount)
    assert.equal(q.vsm.tp + q.vsm.fn, q.vsm.relevantCount)
  }
})
