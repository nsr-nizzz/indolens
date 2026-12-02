import { IndolensIR } from './engine.ts'

export interface BenchmarkQuery {
  id: string
  title: string
  vsmQuery: string
  booleanQuery: string
  rationale: string
  relevantIds: number[]
}

export interface RetrievalMetrics {
  k: number
  retrievedCount: number
  relevantCount: number
  tp: number
  fp: number
  fn: number
  tn: number
  tpIds: number[]
  fpIds: number[]
  fnIds: number[]
  precision: number
  recall: number
  f1: number
  reciprocalRank: number
  averagePrecision: number
}

export interface QueryEvaluationResult {
  query: BenchmarkQuery
  vsm: RetrievalMetrics
  boolean: RetrievalMetrics
  vsmTopIds: number[]
  booleanMatchedIds: number[]
}

export interface AggregateMetrics {
  meanPrecision: number
  meanRecall: number
  meanF1: number
  map: number
  mrr: number
}

export interface BenchmarkSummary {
  k: number
  corpusSize: number
  perQuery: QueryEvaluationResult[]
  vsmAggregate: AggregateMetrics
  booleanAggregate: AggregateMetrics
}

/**
 * 10 benchmark queries with human-verified ground truth relevance sets
 * curated directly from the 146 destinations in LorthGyu/indonesian-tourism.
 */
export const BENCHMARK_QUERIES: BenchmarkQuery[] = [
  {
    id: 'Q1',
    title: 'Wisata Selam & Terumbu Karang',
    vsmQuery: 'snorkeling terumbu karang menyelam bawah laut',
    booleanQuery: '(snorkeling OR menyelam) AND (karang OR laut)',
    rationale:
      'Mencari destinasi bahari & pantai yang memang menawarkan aktivitas snorkeling, diving, atau pengamatan terumbu karang (tidak termasuk pantai non-snorkeling seperti Pantai Panjang).',
    relevantIds: [2, 5, 6, 18, 33, 42, 54, 61, 85, 88, 96, 101, 103, 106, 118, 122, 125, 129, 135, 137, 142, 143],
  },
  {
    id: 'Q2',
    title: 'Candi & Peninggalan Hindu-Buddha',
    vsmQuery: 'candi sejarah relief arsitektur stupa',
    booleanQuery: 'candi AND sejarah',
    rationale:
      'Mencari seluruh destinasi candi bersejarah dari masa kerajaan Hindu-Buddha di Nusantara.',
    relevantIds: [20, 24, 50, 56, 57, 62, 64, 70, 81],
  },
  {
    id: 'Q3',
    title: 'Pendakian Gunung & Kawah',
    vsmQuery: 'gunung kawah pendakian matahari terbit',
    booleanQuery: 'gunung AND (kawah OR pendakian OR sunrise)',
    rationale:
      'Mencari destinasi gunung berapi, kawah vulkanik, dan jalur pendakian dengan panorama puncak.',
    relevantIds: [12, 25, 35, 45, 46, 48, 51, 60, 71, 76, 77, 84, 97, 102],
  },
  {
    id: 'Q4',
    title: 'Kuliner & Pasar Tradisional',
    vsmQuery: 'kuliner makanan khas pasar tradisional',
    booleanQuery: 'kuliner OR pasar',
    rationale:
      'Mencari destinasi wisata kuliner, jajanan khas daerah, dan pasar tradisional yang menjadi pusat kuliner.',
    relevantIds: [29, 44, 52, 72, 73, 100, 115, 133],
  },
  {
    id: 'Q5',
    title: 'Danau & Kaldera Vulkanik',
    vsmQuery: 'danau kaldera vulkanik kawah air jernih',
    booleanQuery: 'danau AND (kaldera OR kawah OR vulkanik)',
    rationale:
      'Mencari destinasi danau alam, danau kawah, maupun danau kaldera di Indonesia.',
    relevantIds: [4, 7, 15, 27, 32, 37, 108, 119, 123, 139, 144],
  },
  {
    id: 'Q6',
    title: 'Air Terjun & Curug Alam',
    vsmQuery: 'air terjun curug hutan tropis sejuk',
    booleanQuery: '(air AND terjun) OR curug',
    rationale:
      'Mencari destinasi air terjun dan curug alami di kawasan pegunungan atau hutan tropis.',
    relevantIds: [9, 17, 59, 82, 105, 134, 138],
  },
  {
    id: 'Q7',
    title: 'Benteng & Arsitektur Kolonial',
    vsmQuery: 'benteng kolonial belanda museum sejarah',
    booleanQuery: '(benteng OR kolonial) AND sejarah',
    rationale:
      'Mencari bangunan bersejarah peninggalan era kolonial, benteng pertahanan, dan kota tua.',
    relevantIds: [30, 40, 58, 63, 74, 86, 136, 140],
  },
  {
    id: 'Q8',
    title: 'Konservasi Satwa Langka Indonesia',
    vsmQuery: 'konservasi satwa langka orangutan komodo badak gajah',
    booleanQuery: '(orangutan OR komodo OR badak OR gajah) AND konservasi',
    rationale:
      'Mencari taman nasional dan pusat konservasi satwa endemik Indonesia seperti orangutan, komodo, badak, dan gajah (tidak termasuk Pulau Padar yang tidak memiliki komodo).',
    relevantIds: [10, 34, 43, 54, 80, 106, 114],
  },
  {
    id: 'Q9',
    title: 'Desa Adat & Budaya Tradisional',
    vsmQuery: 'desa adat kampung tradisional rumah adat budaya',
    booleanQuery: '(desa OR kampung) AND (adat OR tradisional OR budaya)',
    rationale:
      'Mencari desa adat, perkampungan tradisional, dan pusat pelestarian adat istiadat Nusantara.',
    relevantIds: [11, 104, 109, 110, 117, 120, 131, 132, 145],
  },
  {
    id: 'Q10',
    title: 'Pantai Pasir Putih & Selancar',
    vsmQuery: 'pantai pasir putih ombak selancar sunset',
    booleanQuery: 'pantai AND pasir AND (ombak OR selancar OR sunset)',
    rationale:
      'Mencari destinasi pantai berpasir untuk bersantai, menikmati ombak, selancar, atau matahari terbenam.',
    relevantIds: [3, 16, 21, 22, 31, 36, 38, 47, 53, 55, 67, 75, 78, 83, 87, 92, 98, 103, 111, 112, 121, 130, 141],
  },
]

export function computeMetricsAtK(
  retrievedIds: number[],
  relevantIds: number[],
  k: number,
  corpusSize = 146,
): RetrievalMetrics {
  const relevantSet = new Set(relevantIds)
  const cutoff = k > 0 ? retrievedIds.slice(0, k) : retrievedIds
  const retrievedSet = new Set(cutoff)

  const tpIds = cutoff.filter((id) => relevantSet.has(id))
  const fpIds = cutoff.filter((id) => !relevantSet.has(id))
  const fnIds = relevantIds.filter((id) => !retrievedSet.has(id))

  const tp = tpIds.length
  const fp = fpIds.length
  const fn = fnIds.length
  const tn = Math.max(0, corpusSize - tp - fp - fn)

  const precision = cutoff.length > 0 ? tp / cutoff.length : 0
  const recall = relevantIds.length > 0 ? tp / relevantIds.length : 0
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0

  let reciprocalRank = 0
  let hitsSoFar = 0
  let sumPrecisionAtHits = 0

  cutoff.forEach((id, idx) => {
    if (relevantSet.has(id)) {
      const rank = idx + 1
      if (reciprocalRank === 0) reciprocalRank = 1 / rank
      hitsSoFar += 1
      sumPrecisionAtHits += hitsSoFar / rank
    }
  })

  const averagePrecision =
    relevantIds.length > 0 ? sumPrecisionAtHits / Math.min(relevantIds.length, cutoff.length || 1) : 0

  return {
    k,
    retrievedCount: cutoff.length,
    relevantCount: relevantIds.length,
    tp,
    fp,
    fn,
    tn,
    tpIds,
    fpIds,
    fnIds,
    precision,
    recall,
    f1,
    reciprocalRank,
    averagePrecision,
  }
}

export function evaluateCustomQuery(
  engine: IndolensIR,
  vsmQuery: string,
  booleanQuery: string,
  relevantIds: number[],
  k: number,
): {
  vsm: RetrievalMetrics
  boolean: RetrievalMetrics
  vsmTopIds: number[]
  booleanMatchedIds: number[]
} {
  const vsmRes = engine.searchVSM(vsmQuery, 'all')
  const vsmAllIds = vsmRes.allRanked.map((r) => r.doc.id)

  const boolRes = engine.searchBoolean({ rawExpression: booleanQuery, topK: 'all' })
  const booleanMatchedIds = boolRes.allMatched.map((r) => r.doc.id)

  return {
    vsm: computeMetricsAtK(vsmAllIds, relevantIds, k, engine.corpusSize),
    boolean: computeMetricsAtK(booleanMatchedIds, relevantIds, booleanMatchedIds.length || 1, engine.corpusSize),
    vsmTopIds: vsmAllIds.slice(0, k),
    booleanMatchedIds,
  }
}

export function evaluateBenchmark(
  engine: IndolensIR,
  k = 10,
  queries: BenchmarkQuery[] = BENCHMARK_QUERIES,
): BenchmarkSummary {
  const perQuery: QueryEvaluationResult[] = queries.map((query) => {
    const res = evaluateCustomQuery(engine, query.vsmQuery, query.booleanQuery, query.relevantIds, k)
    return { query, ...res }
  })

  const avg = (vals: number[]) => (vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0)

  const vsmAggregate: AggregateMetrics = {
    meanPrecision: avg(perQuery.map((q) => q.vsm.precision)),
    meanRecall: avg(perQuery.map((q) => q.vsm.recall)),
    meanF1: avg(perQuery.map((q) => q.vsm.f1)),
    map: avg(perQuery.map((q) => q.vsm.averagePrecision)),
    mrr: avg(perQuery.map((q) => q.vsm.reciprocalRank)),
  }

  const booleanAggregate: AggregateMetrics = {
    meanPrecision: avg(perQuery.map((q) => q.boolean.precision)),
    meanRecall: avg(perQuery.map((q) => q.boolean.recall)),
    meanF1: avg(perQuery.map((q) => q.boolean.f1)),
    map: avg(perQuery.map((q) => q.boolean.averagePrecision)),
    mrr: avg(perQuery.map((q) => q.boolean.reciprocalRank)),
  }

  return {
    k,
    corpusSize: engine.corpusSize,
    perQuery,
    vsmAggregate,
    booleanAggregate,
  }
}
