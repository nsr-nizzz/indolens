export interface StemMapping {
  token: string
  stem: string
}

export interface PreprocessResult {
  original: string
  caseFolded: string
  cleaned: string
  tokens: string[]
  removedStopwords: string[]
  afterStopwords: string[]
  stemMappings: StemMapping[]
  stems: string[]
}

export const INDONESIAN_STOPWORDS = new Set<string>([
  'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 'dengan', 'pada',
  'adalah', 'ada', 'bisa', 'juga', 'atau', 'sebagai', 'buat', 'banget', 'cuma',
  'pas', 'biar', 'kalau', 'karena', 'tidak', 'tak', 'dalam', 'akan', 'oleh',
  'para', 'serta', 'dapat', 'lebih', 'sangat', 'masih', 'jadi', 'saat', 'antara',
  'sampai', 'seperti', 'sudah', 'belum', 'lagi', 'hanya', 'tetapi', 'namun',
  'pun', 'nya', 'ia', 'dia', 'kami', 'kita', 'kamu', 'anda', 'mereka', 'saya',
  'aku', 'bahkan', 'agar', 'supaya', 'ketika', 'saat', 'sejak', 'hingga', 'selama',
  'tanpa', 'tentang', 'terhadap', 'melalui', 'setiap', 'tiap', 'semua', 'seluruh',
  'banyak', 'sedikit', 'beberapa', 'satu', 'dua', 'tiga', 'empat', 'lima', 'hal',
  'lain', 'lainnya', 'sendiri', 'sama', 'sudah', 'telah', 'sedang', 'pernah',
  'harus', 'wajib', 'boleh', 'ingin', 'mau', 'bakal', 'sering', 'jarang', 'selalu',
  'biasanya', 'umumnya', 'hampir', 'cukup', 'terlalu', 'agak', 'paling', 'begitu',
  'sini', 'situ', 'sana', 'mana', 'apa', 'siapa', 'kapan', 'mengapa', 'kenapa',
  'bagaimana', 'berapa', 'ya', 'yah', 'nih', 'sih', 'kok', 'deh', 'dong', 'lho',
  'kalau', 'bila', 'jika', 'apabila', 'walau', 'walaupun', 'meski', 'meskipun',
  'padahal', 'sedangkan', 'sementara', 'kemudian', 'lalu', 'setelah', 'sebelum',
  'sambil', 'selain', 'kecuali', 'yaitu', 'yakni', 'ialah', 'merupakan', 'termasuk',
  'sekitar', 'kira', 'kurang', 'sebab', 'akibat', 'karenanya', 'maka', 'sehingga',
  'asal', 'asalkan', 'demi', 'guna', 'lewat', 'sebuah', 'suatu', 'sang', 'si', 'tersebut',
  'makanya', 'bikin', 'punya', 'doyan', 'buat', 'kayak', 'gini', 'gitu', 'banget',
  'sekali', 'amat', 'benar', 'betul', 'memang', 'tentu', 'jelas', 'pasti', 'mungkin',
  'rp', 'rb', 'jt', 'atau', 'dll', 'dsb', 'dst', 'hingga', 'sampai', 'menuju',
  'berbagai', 'macam', 'ragam', 'jenis', 'bagian', 'tempat', 'lokasi', 'daerah',
  'kawasan', 'wilayah', 'area', 'sudut', 'sisi', 'jarak', 'waktu', 'jam', 'hari',
  'bulan', 'tahun', 'orang', 'pengunjung', 'wisatawan', 'turis', 'warga', 'penduduk',
])

/**
 * Known root words in the Indonesian tourism domain so rule-based stemming
 * preserves meaningful stems without over-stripping base nouns/adjectives.
 */
const PROTECTED_ROOTS = new Set<string>([
  'alam', 'air', 'airterjun', 'angin', 'api', 'arsitektur', 'asri', 'awan',
  'badak', 'bahari', 'bakau', 'bali', 'bambu', 'bandung', 'banten', 'batak',
  'batik', 'batu', 'bawah', 'belanda', 'bengkulu', 'benteng', 'berenang', 'bersih',
  'biru', 'borobudur', 'bromo', 'bukit', 'budaya', 'bunga', 'bunaken', 'burung',
  'candi', 'canyon', 'cermin', 'ciwidey', 'curug', 'danau', 'dayak', 'derawan',
  'desa', 'dieng', 'diving', 'duyung', 'elang', 'emas', 'estuari', 'festival',
  'foto', 'gajah', 'gamelan', 'gapura', 'gerbang', 'gili', 'gorontalo', 'goa',
  'gua', 'gugus', 'gunung', 'halaman', 'hangat', 'harau', 'hijau', 'hiu',
  'hotel', 'hujan', 'hutan', 'ikan', 'indah', 'istana', 'jakarta', 'jalan',
  'jambi', 'jawa', 'jembatan', 'jernih', 'kafe', 'kain', 'kaldera', 'kalimantan',
  'kampung', 'kapal', 'karang', 'karimunjawa', 'karst', 'kawah', 'kayu', 'kebun',
  'keluarga', 'kerajaan', 'keraton', 'kerinci', 'khas', 'klasik', 'kolam', 'kolonial',
  'komodo', 'konservasi', 'kopi', 'kota', 'kuliner', 'kuning', 'kunjungan', 'kuta',
  'laguna', 'lampu', 'lampung', 'lanskap', 'laut', 'lembah', 'lingkungan', 'lintas',
  'lombok', 'lumba', 'makan', 'makanan', 'malam', 'maluku', 'mangrove', 'manta',
  'maritim', 'masjid', 'matahari', 'megah', 'melayu', 'mentawai', 'merah', 'merapi',
  'minang', 'monas', 'monumen', 'muara', 'murah', 'museum', 'musik', 'nasional',
  'nelayan', 'ngarai', 'nusa', 'ombak', 'orangutan', 'padang', 'pagi', 'pantai',
  'panorama', 'papua', 'pari', 'pasir', 'pasar', 'paus', 'pegunungan', 'pelabuhan',
  'pelangi', 'pemandangan', 'penyu', 'perahu', 'pesisir', 'pohon', 'prambanan',
  'provinsi', 'pulau', 'puncak', 'pura', 'purba', 'ragunan', 'raja', 'ramai',
  'ranau', 'religi', 'relief', 'renang', 'riau', 'rinjani', 'rumah', 'sabang',
  'samosir', 'sanur', 'sate', 'satwa', 'sawah', 'segar', 'sejarah', 'sejuk',
  'selam', 'selatan', 'semarang', 'semeru', 'seni', 'sepi', 'sepeda', 'seribu',
  'siak', 'snorkeling', 'sore', 'spot', 'stupa', 'sulawesi', 'sumatera', 'sumber',
  'sungai', 'sunrise', 'sunset', 'surfing', 'taman', 'tanah', 'tanjung', 'tari',
  'tarik', 'tawar', 'tebing', 'teduh', 'teluk', 'tenang', 'tenggara', 'tenun',
  'terasering', 'terbit', 'terumbu', 'timur', 'toba', 'toraja', 'tradisi',
  'tradisional', 'trekking', 'tropis', 'ubud', 'udara', 'ujung', 'uluwatu',
  'unik', 'upacara', 'utara', 'vihara', 'vulkanik', 'wakatobi', 'warisan',
  'warna', 'wisata', 'yogyakarta', 'ziarah',
])

const IRREGULAR_STEMS: Record<string, string> = {
  berenang: 'renang',
  bersejarah: 'sejarah',
  berkunjung: 'kunjung',
  mengunjungi: 'kunjung',
  kunjungan: 'kunjung',
  dikunjungi: 'kunjung',
  menyelam: 'selam',
  menyelami: 'selam',
  penyelam: 'selam',
  penyelaman: 'selam',
  mendaki: 'daki',
  pendaki: 'daki',
  pendakian: 'daki',
  menikmati: 'nikmat',
  penikmat: 'nikmat',
  kenikmatan: 'nikmat',
  keindahan: 'indah',
  memperindah: 'indah',
  pegunungan: 'gunung',
  perbukitan: 'bukit',
  pemandangan: 'pandang',
  memandang: 'pandang',
  dipandang: 'pandang',
  tersembunyi: 'sembunyi',
  menyimpan: 'simpan',
  tersimpan: 'simpan',
  menawarkan: 'tawar',
  ditawarkan: 'tawar',
  menyajikan: 'saji',
  disajikan: 'saji',
  sajian: 'saji',
  kulineran: 'kuliner',
  makanan: 'makan',
  memakan: 'makan',
  minuman: 'minum',
  meminum: 'minum',
  berselancar: 'selancar',
  peselancar: 'selancar',
  berjalan: 'jalan',
  perjalanan: 'jalan',
  berfoto: 'foto',
  fotografer: 'foto',
  fotografi: 'foto',
  berkeliling: 'keliling',
  mengelilingi: 'keliling',
  bermain: 'main',
  permainan: 'main',
  berbelanja: 'belanja',
  berperahu: 'perahu',
  bersantai: 'santai',
  menenangkan: 'tenang',
  ketenangan: 'tenang',
  kesejukan: 'sejuk',
  menyejukkan: 'sejuk',
  kebersihan: 'bersih',
  keberagaman: 'ragam',
  beragam: 'ragam',
  kebudayaan: 'budaya',
  berbudaya: 'budaya',
  peninggalan: 'tinggal',
  terkenal: 'kenal',
  mengenal: 'kenal',
  dikenal: 'kenal',
  terletak: 'letak',
  terbaik: 'baik',
  terbesar: 'besar',
  tertinggi: 'tinggi',
  terluas: 'luas',
  terpanjang: 'panjang',
  terindah: 'indah',
  terawat: 'rawat',
  merawat: 'rawat',
  dipercaya: 'percaya',
  kepercayaan: 'percaya',
  membangun: 'bangun',
  bangunan: 'bangun',
  dibangun: 'bangun',
  melestarikan: 'lestari',
  pelestarian: 'lestari',
  dilindungi: 'lindung',
  perlindungan: 'lindung',
  menyaksikan: 'saksi',
  disaksikan: 'saksi',
  menjelajahi: 'jelajah',
  penjelajah: 'jelajah',
  penjelajahan: 'jelajah',
  berkemah: 'kemah',
  perkemahan: 'kemah',
  berlabuh: 'labuh',
  pelabuhan: 'labuh',
  penangkaran: 'tangkar',
  pengamatan: 'amat',
  mengamati: 'amat',
  menyusuri: 'susur',
  menyeberangi: 'seberang',
  penyeberangan: 'seberang',
  bersebelahan: 'sebelah',
  bergradasi: 'gradasi',
  berwarna: 'warna',
  berombak: 'ombak',
  berpasir: 'pasir',
  berbatu: 'batu',
  berkabut: 'kabut',
  berbukit: 'bukit',
  berhutan: 'hutan',
  berair: 'air',
  berpulau: 'pulau',
  kepulauan: 'pulau',
  perairan: 'air',
  pedesaan: 'desa',
  perkotaan: 'kota',
  keramaian: 'ramai',
  kesenian: 'seni',
  kesultanan: 'sultan',
  kerajaan: 'raja',
  kemerdekaan: 'merdeka',
  kegiatan: 'giat',
  keunikan: 'unik',
  kekayaan: 'kaya',
  keanekaragaman: 'aneka',
  pertunjukan: 'tunjuk',
  menunjukkan: 'tunjuk',
  berarsitektur: 'arsitektur',
  bernuansa: 'nuansa',
  berusia: 'usia',
  berlokasi: 'lokasi',
  bertempat: 'tempat',
  berdaya: 'daya',
  berbagai: 'bagai',
}

function stripInflectionalSuffixes(word: string): string {
  let w = word
  if (w.length <= 4) return w

  // Strip particles: -lah, -kah, -tah, -pun
  if (/(lah|kah|tah|pun)$/.test(w) && w.length > 5) {
    w = w.replace(/(lah|kah|tah|pun)$/, '')
  }

  // Strip possessive pronouns: -ku, -mu, -nya
  if (/(ku|mu|nya)$/.test(w) && w.length > 4) {
    w = w.replace(/(ku|mu|nya)$/, '')
  }

  return w
}

function stripDerivationPrefix(word: string): { stem: string; stripped: boolean } {
  if (word.length <= 4 || PROTECTED_ROOTS.has(word)) {
    return { stem: word, stripped: false }
  }

  // me- / meng- / meny- / men- / mem-
  if (word.startsWith('meng') && word.length > 6) {
    const rest = word.slice(4)
    if (PROTECTED_ROOTS.has('k' + rest)) return { stem: 'k' + rest, stripped: true }
    return { stem: rest, stripped: true }
  }
  if (word.startsWith('meny') && word.length > 6) {
    return { stem: 's' + word.slice(4), stripped: true }
  }
  if (word.startsWith('men') && word.length > 5) {
    const rest = word.slice(3)
    if (PROTECTED_ROOTS.has('t' + rest)) return { stem: 't' + rest, stripped: true }
    return { stem: rest, stripped: true }
  }
  if (word.startsWith('mem') && word.length > 5) {
    const rest = word.slice(3)
    if (PROTECTED_ROOTS.has('p' + rest)) return { stem: 'p' + rest, stripped: true }
    return { stem: rest, stripped: true }
  }
  if (word.startsWith('me') && word.length > 5 && /^[lrwy]/.test(word.slice(2))) {
    return { stem: word.slice(2), stripped: true }
  }

  // pe- / peng- / peny- / pen- / pem- / per-
  if (word.startsWith('peng') && word.length > 6) {
    const rest = word.slice(4)
    if (PROTECTED_ROOTS.has('k' + rest)) return { stem: 'k' + rest, stripped: true }
    return { stem: rest, stripped: true }
  }
  if (word.startsWith('peny') && word.length > 6) {
    return { stem: 's' + word.slice(4), stripped: true }
  }
  if (word.startsWith('pen') && word.length > 5) {
    const rest = word.slice(3)
    if (PROTECTED_ROOTS.has('t' + rest)) return { stem: 't' + rest, stripped: true }
    return { stem: rest, stripped: true }
  }
  if (word.startsWith('pem') && word.length > 5) {
    const rest = word.slice(3)
    if (PROTECTED_ROOTS.has('p' + rest)) return { stem: 'p' + rest, stripped: true }
    return { stem: rest, stripped: true }
  }
  if (word.startsWith('per') && word.length > 5) {
    return { stem: word.slice(3), stripped: true }
  }

  // ber- / ter- / di- / ke- / se-
  if (word.startsWith('ber') && word.length > 5) {
    return { stem: word.slice(3), stripped: true }
  }
  if (word.startsWith('ter') && word.length > 5) {
    return { stem: word.slice(3), stripped: true }
  }
  if ((word.startsWith('di') || word.startsWith('ke') || word.startsWith('se')) && word.length > 5) {
    const candidate = word.slice(2)
    if (PROTECTED_ROOTS.has(candidate) || /(kan|an|i)$/.test(candidate)) {
      return { stem: candidate, stripped: true }
    }
  }

  return { stem: word, stripped: false }
}

function stripDerivationSuffix(word: string): string {
  if (word.length <= 4 || PROTECTED_ROOTS.has(word)) return word

  if (word.endsWith('kan') && word.length > 5) {
    return word.slice(0, -3)
  }
  if (word.endsWith('an') && word.length > 4) {
    const candidate = word.slice(0, -2)
    if (candidate.length >= 3) return candidate
  }
  if (word.endsWith('i') && word.length > 5 && !/[aiueo]i$/.test(word)) {
    const candidate = word.slice(0, -1)
    if (PROTECTED_ROOTS.has(candidate)) return candidate
  }

  return word
}

/**
 * Rule-based Indonesian stemmer tailored for tourism IR.
 * Uses irregular stem lookup, root-word protection, inflectional suffix removal,
 * and Nazief-Adriani-style prefix/suffix stripping.
 */
export function stemIndonesian(token: string): string {
  const lower = token.toLowerCase().trim()
  if (!lower || lower.length <= 3) return lower
  if (IRREGULAR_STEMS[lower]) return IRREGULAR_STEMS[lower]
  if (PROTECTED_ROOTS.has(lower)) return lower

  let current = stripInflectionalSuffixes(lower)
  if (IRREGULAR_STEMS[current]) return IRREGULAR_STEMS[current]
  if (PROTECTED_ROOTS.has(current)) return current

  const pref = stripDerivationPrefix(current)
  current = pref.stem
  if (IRREGULAR_STEMS[current]) return IRREGULAR_STEMS[current]
  if (PROTECTED_ROOTS.has(current)) return current

  const suff = stripDerivationSuffix(current)
  current = suff
  if (IRREGULAR_STEMS[current]) return IRREGULAR_STEMS[current]

  return current.length >= 2 ? current : lower
}

/**
 * Executes the 5-stage Indonesian text preprocessing pipeline and returns
 * intermediate results at every stage for inspection and explanation.
 */
export function preprocessText(text: string): PreprocessResult {
  const original = text
  const caseFolded = text.normalize('NFKC').toLowerCase()

  // Remove URLs, replace punctuation/digits/dashes with spaces, collapse whitespace
  const cleaned = caseFolded
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const tokens = cleaned ? cleaned.split(' ').filter((t) => t.length >= 2) : []

  const removedStopwords: string[] = []
  const afterStopwords: string[] = []
  for (const token of tokens) {
    if (INDONESIAN_STOPWORDS.has(token)) {
      removedStopwords.push(token)
    } else {
      afterStopwords.push(token)
    }
  }

  const stemMappings: StemMapping[] = []
  const seenMapping = new Set<string>()
  const stems: string[] = []

  for (const token of afterStopwords) {
    const stem = stemIndonesian(token)
    stems.push(stem)
    if (!seenMapping.has(token)) {
      seenMapping.add(token)
      stemMappings.push({ token, stem })
    }
  }

  return {
    original,
    caseFolded,
    cleaned,
    tokens,
    removedStopwords,
    afterStopwords,
    stemMappings,
    stems,
  }
}
