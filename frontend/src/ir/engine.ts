import {
  type Destination,
  getBestTimeGroup,
  getTicketGroup,
} from '../data/destinations.ts'
import { type PreprocessResult, preprocessText } from './preprocessing.ts'

export interface IndexedDocument {
  doc: Destination
  rawText: string
  preprocess: PreprocessResult
  tf: Map<string, number>
  tfidf: Map<string, number>
  norm: number
}

export interface QueryTermWeight {
  term: string
  tf: number
  df: number
  idf: number
  weight: number
}

export interface VsmTermContribution {
  term: string
  queryTf: number
  docTf: number
  df: number
  idf: number
  queryWeight: number
  docWeight: number
  product: number
}

export interface VsmResultItem {
  rank: number
  doc: Destination
  score: number
  dotProduct: number
  docNorm: number
  queryNorm: number
  matchedTerms: VsmTermContribution[]
  topDocTerms: Array<{ term: string; tf: number; idf: number; weight: number }>
  docPreprocess: PreprocessResult
}

export interface VsmSearchResponse {
  query: string
  topK: number | 'all'
  corpusSize: number
  queryPreprocess: PreprocessResult
  queryTerms: QueryTermWeight[]
  queryNorm: number
  totalMatched: number
  allRanked: VsmResultItem[]
  results: VsmResultItem[]
}

export type BooleanFilterStatus = 'off' | 'include' | 'exclude'

export interface BooleanKeywordClause {
  value: string
  status: 'off' | 'and' | 'not'
  or: boolean
}

export interface BooleanTermPosting {
  rawTerm: string
  stem: string
  df: number
  matchedInDoc?: boolean
}

export interface BooleanResultItem {
  doc: Destination
  matchedTerms: string[]
  excludedChecked: string[]
  filterSummary: string[]
  docPreprocess: PreprocessResult
}

export interface BooleanSearchResponse {
  expression: string
  rawQueryMode: boolean
  parseError: string | null
  termPostings: BooleanTermPosting[]
  totalMatched: number
  allMatched: BooleanResultItem[]
  results: BooleanResultItem[]
}

type BoolAst =
  | { type: 'TERM'; raw: string; stem: string }
  | { type: 'NOT'; operand: BoolAst }
  | { type: 'AND'; left: BoolAst; right: BoolAst }
  | { type: 'OR'; left: BoolAst; right: BoolAst }

interface BoolToken {
  type: 'TERM' | 'AND' | 'OR' | 'NOT' | 'LPAREN' | 'RPAREN'
  value: string
}

function tokenizeBooleanQuery(input: string): BoolToken[] {
  const tokens: BoolToken[] = []
  const rawParts = input.match(/\(|\)|[^\s()]+/g) || []
  for (const part of rawParts) {
    if (part === '(') tokens.push({ type: 'LPAREN', value: '(' })
    else if (part === ')') tokens.push({ type: 'RPAREN', value: ')' })
    else if (part === 'AND' || part === '&&') tokens.push({ type: 'AND', value: 'AND' })
    else if (part === 'OR' || part === '||') tokens.push({ type: 'OR', value: 'OR' })
    else if (part === 'NOT' || part === '!') tokens.push({ type: 'NOT', value: 'NOT' })
    else tokens.push({ type: 'TERM', value: part })
  }
  return tokens
}

function parseBooleanExpression(input: string): { ast: BoolAst | null; error: string | null } {
  const tokens = tokenizeBooleanQuery(input.trim())
  if (!tokens.length) return { ast: null, error: null }

  let pos = 0
  const peek = () => tokens[pos]
  const consume = () => tokens[pos++]

  function parseOr(): BoolAst {
    let left = parseAnd()
    while (peek()?.type === 'OR') {
      consume()
      const right = parseAnd()
      left = { type: 'OR', left, right }
    }
    return left
  }

  function parseAnd(): BoolAst {
    let left = parseNot()
    while (
      peek() &&
      (peek().type === 'AND' ||
        peek().type === 'NOT' ||
        peek().type === 'TERM' ||
        peek().type === 'LPAREN')
    ) {
      if (peek().type === 'AND') consume()
      const right = parseNot()
      left = { type: 'AND', left, right }
    }
    return left
  }

  function parseNot(): BoolAst {
    if (peek()?.type === 'NOT') {
      consume()
      return { type: 'NOT', operand: parseNot() }
    }
    return parsePrimary()
  }

  function parsePrimary(): BoolAst {
    const tok = peek()
    if (!tok) throw new Error('Ekspresi Boolean tidak lengkap di akhir query.')
    if (tok.type === 'LPAREN') {
      consume()
      const inner = parseOr()
      if (peek()?.type !== 'RPAREN') {
        throw new Error('Kurung tutup ")" tidak ditemukan.')
      }
      consume()
      return inner
    }
    if (tok.type === 'TERM') {
      consume()
      const prep = preprocessText(tok.value)
      const stem = prep.stems[0] ?? tok.value.toLowerCase()
      return { type: 'TERM', raw: tok.value, stem }
    }
    throw new Error(`Token tidak terduga "${tok.value}" pada ekspresi Boolean.`)
  }

  try {
    const ast = parseOr()
    if (pos < tokens.length) {
      return { ast: null, error: `Token berlebih "${tokens[pos].value}" tidak dapat diproses.` }
    }
    return { ast, error: null }
  } catch (err) {
    return {
      ast: null,
      error: err instanceof Error ? err.message : 'Sintaks query Boolean tidak valid.',
    }
  }
}

function collectAstTerms(ast: BoolAst | null, out: Array<{ raw: string; stem: string }> = []) {
  if (!ast) return out
  if (ast.type === 'TERM') out.push({ raw: ast.raw, stem: ast.stem })
  else if (ast.type === 'NOT') collectAstTerms(ast.operand, out)
  else {
    collectAstTerms(ast.left, out)
    collectAstTerms(ast.right, out)
  }
  return out
}

function evaluateAst(
  ast: BoolAst,
  docTerms: Set<string>,
  rawTextLower: string,
  matchedPositive: Set<string>,
  checkedNegative: Set<string>,
  negated = false,
): boolean {
  switch (ast.type) {
    case 'TERM': {
      const hit = docTerms.has(ast.stem) || rawTextLower.includes(ast.raw.toLowerCase())
      if (negated) checkedNegative.add(ast.stem)
      else if (hit) matchedPositive.add(ast.stem)
      return hit
    }
    case 'NOT':
      return !evaluateAst(ast.operand, docTerms, rawTextLower, matchedPositive, checkedNegative, !negated)
    case 'AND':
      return (
        evaluateAst(ast.left, docTerms, rawTextLower, matchedPositive, checkedNegative, negated) &&
        evaluateAst(ast.right, docTerms, rawTextLower, matchedPositive, checkedNegative, negated)
      )
    case 'OR': {
      const l = evaluateAst(ast.left, docTerms, rawTextLower, matchedPositive, checkedNegative, negated)
      const r = evaluateAst(ast.right, docTerms, rawTextLower, matchedPositive, checkedNegative, negated)
      return l || r
    }
  }
}

export class IndolensIR {
  readonly docs: Destination[]
  readonly corpusSize: number
  readonly indexedDocs: IndexedDocument[]
  readonly indexedById: Map<number, IndexedDocument>
  readonly invertedIndex: Map<string, Map<number, number>>
  readonly df: Map<string, number>
  readonly idf: Map<string, number>
  readonly vocabularySize: number

  constructor(docs: Destination[]) {
    this.docs = docs
    this.corpusSize = docs.length
    this.invertedIndex = new Map()
    this.df = new Map()
    this.idf = new Map()
    this.indexedById = new Map()

    // Stage 1: Preprocess all documents and compute TF & Inverted Index
    const tempDocs = docs.map((doc) => {
      const rawText = `${doc.destination} ${doc.province} ${doc.type} ${doc.description}`
      const preprocess = preprocessText(rawText)
      const tf = new Map<string, number>()

      for (const stem of preprocess.stems) {
        tf.set(stem, (tf.get(stem) ?? 0) + 1)
      }

      for (const [term, count] of tf.entries()) {
        let postings = this.invertedIndex.get(term)
        if (!postings) {
          postings = new Map()
          this.invertedIndex.set(term, postings)
        }
        postings.set(doc.id, count)
      }

      return { doc, rawText, preprocess, tf }
    })

    // Stage 2: Compute DF and IDF = log10((N + 1) / df(t))
    for (const [term, postings] of this.invertedIndex.entries()) {
      const docFreq = postings.size
      this.df.set(term, docFreq)
      this.idf.set(term, Math.log10((this.corpusSize + 1) / docFreq))
    }

    this.vocabularySize = this.invertedIndex.size

    // Stage 3: Compute TF-IDF vectors and L2 Euclidean norms for each document
    this.indexedDocs = tempDocs.map(({ doc, rawText, preprocess, tf }) => {
      const tfidf = new Map<string, number>()
      let sumSquares = 0

      for (const [term, termFreq] of tf.entries()) {
        const termIdf = this.idf.get(term) ?? 0
        const weight = termFreq * termIdf
        tfidf.set(term, weight)
        sumSquares += weight * weight
      }

      const norm = Math.sqrt(sumSquares)
      const entry: IndexedDocument = { doc, rawText, preprocess, tf, tfidf, norm }
      this.indexedById.set(doc.id, entry)
      return entry
    })
  }

  /**
   * Vector Space Model search using TF-IDF weighting and Cosine Similarity.
   * Formula:
   *   TF(t, d) = raw term frequency in preprocessed document d
   *   IDF(t)   = log10((N + 1) / df(t))
   *   W(t, d)  = TF(t, d) * IDF(t)
   *   Cosine(q, d) = (sum_{t in q ∩ d} W(t, q) * W(t, d)) / (||q|| * ||d||)
   */
  searchVSM(query: string, topK: number | 'all' = 'all'): VsmSearchResponse {
    const queryPreprocess = preprocessText(query)
    const queryTfMap = new Map<string, number>()

    for (const stem of queryPreprocess.stems) {
      queryTfMap.set(stem, (queryTfMap.get(stem) ?? 0) + 1)
    }

    const queryTerms: QueryTermWeight[] = []
    const queryWeights = new Map<string, number>()
    let queryNormSq = 0

    for (const [term, tf] of queryTfMap.entries()) {
      const df = this.df.get(term) ?? 0
      const idf = df > 0 ? (this.idf.get(term) ?? 0) : 0
      const weight = tf * idf
      queryTerms.push({ term, tf, df, idf, weight })
      queryWeights.set(term, weight)
      queryNormSq += weight * weight
    }

    const queryNorm = Math.sqrt(queryNormSq)

    if (queryPreprocess.stems.length === 0 || queryNorm === 0) {
      return {
        query,
        topK,
        corpusSize: this.corpusSize,
        queryPreprocess,
        queryTerms,
        queryNorm,
        totalMatched: 0,
        allRanked: [],
        results: [],
      }
    }

    const scored: VsmResultItem[] = []

    for (const entry of this.indexedDocs) {
      if (entry.norm === 0) continue

      let dotProduct = 0
      const matchedTerms: VsmTermContribution[] = []

      for (const qt of queryTerms) {
        if (qt.weight === 0) continue
        const docTf = entry.tf.get(qt.term) ?? 0
        if (docTf === 0) continue

        const docWeight = entry.tfidf.get(qt.term) ?? 0
        const product = qt.weight * docWeight
        dotProduct += product

        matchedTerms.push({
          term: qt.term,
          queryTf: qt.tf,
          docTf,
          df: qt.df,
          idf: qt.idf,
          queryWeight: qt.weight,
          docWeight,
          product,
        })
      }

      if (dotProduct <= 0) continue

      const score = dotProduct / (queryNorm * entry.norm)
      const topDocTerms = Array.from(entry.tfidf.entries())
        .map(([term, weight]) => ({
          term,
          tf: entry.tf.get(term) ?? 0,
          idf: this.idf.get(term) ?? 0,
          weight,
        }))
        .sort((a, b) => b.weight - a.weight)
        .slice(0, 8)

      scored.push({
        rank: 0,
        doc: entry.doc,
        score,
        dotProduct,
        docNorm: entry.norm,
        queryNorm,
        matchedTerms: matchedTerms.sort((a, b) => b.product - a.product),
        topDocTerms,
        docPreprocess: entry.preprocess,
      })
    }

    scored.sort((a, b) => b.score - a.score || a.doc.id - b.doc.id)
    scored.forEach((item, idx) => {
      item.rank = idx + 1
    })

    const results = topK === 'all' ? scored : scored.slice(0, topK)

    return {
      query,
      topK,
      corpusSize: this.corpusSize,
      queryPreprocess,
      queryTerms,
      queryNorm,
      totalMatched: scored.length,
      allRanked: scored,
      results,
    }
  }

  /**
   * Boolean Retrieval over the preprocessed inverted index + structured metadata filters.
   * Supports either a raw Boolean expression string (AND, OR, NOT, parentheses)
   * or structured keyword clauses from the visual builder.
   */
  searchBoolean(params: {
    rawExpression?: string
    keywords?: BooleanKeywordClause[]
    excludedWords?: string[]
    filters?: Record<string, BooleanFilterStatus>
    topK?: number | 'all'
  }): BooleanSearchResponse {
    const {
      rawExpression = '',
      keywords = [],
      excludedWords = [],
      filters = {},
      topK = 'all',
    } = params

    const trimmedRaw = rawExpression.trim()
    const rawQueryMode = trimmedRaw.length > 0

    let ast: BoolAst | null = null
    let parseError: string | null = null
    let expressionLabel = ''
    const termPairs: Array<{ raw: string; stem: string }> = []

    if (rawQueryMode) {
      const parsed = parseBooleanExpression(trimmedRaw)
      ast = parsed.ast
      parseError = parsed.error
      expressionLabel = trimmedRaw
      collectAstTerms(ast, termPairs)
    } else {
      const activeKeywords = keywords.filter((k) => k.status !== 'off' && k.value.trim())
      const excludedOnly = excludedWords.map((w) => w.trim()).filter(Boolean)

      const required = activeKeywords.filter((k) => k.status === 'and' && !k.or)
      const alternatives = activeKeywords.filter((k) => k.status === 'and' && k.or)
      const negated = [
        ...activeKeywords.filter((k) => k.status === 'not').map((k) => k.value.trim()),
        ...excludedOnly,
      ]

      const parts: string[] = []
      for (const r of required) parts.push(r.value.trim())
      if (alternatives.length === 1) parts.push(alternatives[0].value.trim())
      else if (alternatives.length > 1) {
        parts.push(`(${alternatives.map((a) => a.value.trim()).join(' OR ')})`)
      }
      for (const n of negated) parts.push(`NOT ${n}`)

      expressionLabel = parts.join(' AND ')
      if (expressionLabel) {
        const parsed = parseBooleanExpression(expressionLabel)
        ast = parsed.ast
        parseError = parsed.error
        collectAstTerms(ast, termPairs)
      }
    }

    const seenTerm = new Set<string>()
    const termPostings: BooleanTermPosting[] = []
    for (const pair of termPairs) {
      if (seenTerm.has(pair.stem)) continue
      seenTerm.add(pair.stem)
      termPostings.push({
        rawTerm: pair.raw,
        stem: pair.stem,
        df: this.df.get(pair.stem) ?? 0,
      })
    }

    if (parseError) {
      return {
        expression: expressionLabel || 'Query tidak valid',
        rawQueryMode,
        parseError,
        termPostings,
        totalMatched: 0,
        allMatched: [],
        results: [],
      }
    }

    const passesGroup = (prefix: string, value: string): { ok: boolean; label: string | null } => {
      const group = Object.entries(filters).filter(([key]) => key.startsWith(`${prefix}:`))
      const included = group
        .filter(([, status]) => status === 'include')
        .map(([key]) => key.slice(prefix.length + 1))
      const excluded = group
        .filter(([, status]) => status === 'exclude')
        .map(([key]) => key.slice(prefix.length + 1))

      const ok = (!included.length || included.includes(value)) && !excluded.includes(value)
      if (!ok) return { ok: false, label: null }
      if (included.includes(value)) return { ok: true, label: `${prefix}=${value}` }
      return { ok: true, label: null }
    }

    const allMatched: BooleanResultItem[] = []

    for (const entry of this.indexedDocs) {
      const d = entry.doc
      const checks = [
        passesGroup('type', d.type),
        passesGroup('province', d.province),
        passesGroup('popularity', d.popularity),
        passesGroup('best_time', getBestTimeGroup(d)),
        passesGroup('ticket', getTicketGroup(d)),
      ]
      if (checks.some((c) => !c.ok)) continue

      const filterSummary = checks.map((c) => c.label).filter((x): x is string => Boolean(x))
      const matchedPositive = new Set<string>()
      const checkedNegative = new Set<string>()

      if (ast) {
        const docTerms = new Set(entry.tf.keys())
        const rawLower = entry.rawText.toLowerCase()
        const ok = evaluateAst(ast, docTerms, rawLower, matchedPositive, checkedNegative)
        if (!ok) continue
      }

      allMatched.push({
        doc: d,
        matchedTerms: Array.from(matchedPositive),
        excludedChecked: Array.from(checkedNegative),
        filterSummary,
        docPreprocess: entry.preprocess,
      })
    }

    const results = topK === 'all' ? allMatched : allMatched.slice(0, topK)

    return {
      expression: expressionLabel || 'Filter dataset aktif (tanpa query kata kunci)',
      rawQueryMode,
      parseError: null,
      termPostings,
      totalMatched: allMatched.length,
      allMatched,
      results,
    }
  }
}
