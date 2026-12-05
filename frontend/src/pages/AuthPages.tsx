import { FormEvent, ReactNode, useEffect, useState } from 'react'
import { Icon } from '../components/Icons'
import { PROVINCES } from '../data/destinations'
import { apiRequest } from '../services/api'

export interface Account {
  name: string
  email: string
  password?: string
  province?: string
  bio?: string
}

const DEMO_ACCOUNT: Account = {
  name: 'Mahasiswa Demo',
  email: 'demo@indolens.id',
  password: 'indolens2026',
  province: 'DI Yogyakarta',
  bio: 'Pengguna demo untuk pengujian pencarian dan wishlist Indolens.',
}

function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div>
          <span className="eyebrow light">Jelajahi Indonesia</span>
          <h2>Simpan destinasi impianmu di Nusantara.</h2>
          <p>
            Masuk ke akun Indolens untuk menyimpan wishlist destinasi wisata favorit dari seluruh
            penjuru Indonesia.
          </p>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-box">
          <span className="eyebrow">Akun Indolens</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  )
}

export function LoginPage({
  navigate,
  auth,
}: {
  navigate: (path: string) => void
  auth: (account: Account) => void
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')


  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!/\S+@\S+\.\S+/.test(email)) {
      return setError('Masukkan alamat email yang valid.')
    }

    if (password.length < 8) {
      return setError('Password minimal 8 karakter.')
    }

    try {
      const result = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
        }),
      })

      localStorage.setItem('token', result.token)

      auth({
        name: result.user.name,
        email: result.user.email,
        province: result.user.province || '',
        bio: result.user.bio || '',
      })
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Login gagal. Silakan coba lagi.',
      )
    }
  }

  return (
    <AuthShell
      title="Selamat datang kembali"
      subtitle="Masuk untuk menyimpan dan mengelola destinasi favoritmu."
    >
      <form className="auth-form" onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
          />
        </label>
        <label>
          Password
          <div className="password-field">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 8 karakter"
            />
            <button type="button" onClick={() => setShow(!show)} aria-label="Tampilkan password">
              <Icon name="eye" size={18} />
            </button>
          </div>
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn full" type="submit">
          Masuk
        </button>
        <p className="auth-switch">
          Belum punya akun?{' '}
          <button type="button" onClick={() => navigate('/daftar')}>
            Daftar
          </button>
        </p>
      </form>
    </AuthShell>
  )
}

export function RegisterPage({
  navigate,
  auth,
}: {
  navigate: (path: string) => void
  auth: (account: Account) => void
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    agree: false,
  })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const update = (key: string, value: string | boolean) => setForm({ ...form, [key]: value })

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) {
      return setError('Nama lengkap wajib diisi.')
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return setError('Masukkan alamat email yang valid.')
    }

    if (form.password.length < 8) {
      return setError('Password minimal 8 karakter.')
    }

    if (form.password !== form.confirm) {
      return setError('Password dan konfirmasi harus sama.')
    }

    if (!form.agree) {
      return setError('Setujui ketentuan penggunaan untuk melanjutkan.')
    }

    try {
      const result = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        }),
      })

      localStorage.setItem('token', result.token)

      auth({
        name: result.user.name,
        email: result.user.email,
        province: result.user.province || '',
        bio: result.user.bio || '',
      })
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Registrasi gagal. Silakan coba lagi.',
      )
    }
  }

  return (
    <AuthShell title="Mulai perjalananmu" subtitle="Buat akun untuk menyimpan destinasi impianmu.">
      <form className="auth-form" onSubmit={submit}>
        <label>
          Nama lengkap
          <input
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Nama lengkap"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="nama@email.com"
          />
        </label>
        <div className="form-grid">
          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                placeholder="Minimal 8 karakter"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                <Icon name="eye" size={18} />
              </button>
            </div>
          </label>

          <label>
            Konfirmasi password
            <div className="password-field">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={form.confirm}
                onChange={(e) => update('confirm', e.target.value)}
                placeholder="Ulangi password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={showConfirm ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                <Icon name="eye" size={18} />
              </button>
            </div>
          </label>
        </div>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) => update('agree', e.target.checked)}
          />{' '}
          Saya menyetujui syarat dan ketentuan Indolens.
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn full" type="submit">
          Daftar
        </button>
        <p className="auth-switch">
          Sudah punya akun?{' '}
          <button type="button" onClick={() => navigate('/masuk')}>
            Masuk
          </button>
        </p>
      </form>
    </AuthShell>
  )
}

export function AccountPage({
  navigate,
  user,
  email,
  updateProfile,
  logout,
  favorites,
}: {
  navigate: (path: string) => void
  user: string
  email: string
  updateProfile: (account: Account) => Promise<void>
  logout: () => void
  favorites: number[]
}) {
  const [form, setForm] = useState<Account>({
    name: user,
    email,
    province: '',
    bio: '',
  })
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Mengambil data profil terbaru dari database
  useEffect(() => {
    let active = true

    const loadProfile = async () => {
      try {
        const result = await apiRequest('/api/users/me')

        if (!active) return

        setForm({
          name: result.user.name || '',
          email: result.user.email || '',
          province: result.user.province || '',
          bio: result.user.bio || '',
        })
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Gagal mengambil data profil.',
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [])

  const update = (key: keyof Account, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSaved(false)

    try {
      await updateProfile(form)
      setSaved(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan perubahan profil.',
      )
    }
  }

  return (
    <main className="account-page">
      <aside className="account-sidebar">
        <div className="account-avatar">
          {user.charAt(0).toUpperCase()}
        </div>
        <h2>{user}</h2>
        <p>{email}</p>
        <nav>
          <button className="active">Ubah Profil</button>
          <button onClick={() => navigate('/favorit')}>
            Wishlist <span>{favorites.length}</span>
          </button>
          <button onClick={() => navigate('/pencarian')}>
            Pencarian
          </button>
        </nav>
        <button className="logout-btn" onClick={logout}>
          Keluar dari akun
        </button>
      </aside>

      <section className="account-content">
        <span className="eyebrow">Akun saya</span>
        <h1>Ubah Profil</h1>
        <p>Kelola informasi profil dan preferensi akun Indolens.</p>

        {loading ? (
          <p>Memuat data profil...</p>
        ) : (
          <form className="profile-form" onSubmit={submit}>
            <div className="form-grid">
              <label>
                Nama lengkap
                <input
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  readOnly
                />
              </label>
            </div>

            <label>
              Provinsi
              <select
                value={form.province || ''}
                onChange={(e) => update('province', e.target.value)}
              >
                <option value="">Pilih provinsi</option>
                {PROVINCES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Bio singkat
              <textarea
                value={form.bio || ''}
                onChange={(e) => update('bio', e.target.value)}
                placeholder="Ceritakan minat perjalananmu..."
              />
            </label>

            {error && <p className="form-error">{error}</p>}
            {saved && (
              <p className="success-message">
                Perubahan profil berhasil disimpan.
              </p>
            )}

            <button className="primary-btn" type="submit">
              Simpan Perubahan
            </button>
          </form>
        )}
      </section>
    </main>
  )
}
