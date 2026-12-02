"use client"

const API_URL = "/api/backend/auth"

export interface AuthUser {
  id: string
  email: string
  name: string
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isBcryptCompatible(password: string): boolean {
  return new TextEncoder().encode(password).length <= 72
}

function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("auth-change"))
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (typeof window === "undefined") return null
  try {
    const res = await fetch(`${API_URL}/me`, {
      credentials: "same-origin",
      cache: "no-store",
    })
    if (!res.ok) return null
    return (await res.json()) as AuthUser
  } catch {
    return null
  }
}

/**
 * Sliding-session renewal: asks the backend to mint a fresh access token; the
 * BFF rotates the HttpOnly session cookie on success. Long voice sessions
 * call this on a heartbeat so an active session never expires
 * mid-conversation. Silent on failure — the next real API call surfaces the
 * 401 through its normal error path.
 *
 * Several components mount useAuth on the same page (guard + header chip),
 * each running its own heartbeat; the cooldown collapses those into a single
 * real renewal per window instead of one request per consumer.
 */
let lastRefreshAt = 0
const REFRESH_COOLDOWN_MS = 4 * 60 * 1000

export async function refreshSession(): Promise<boolean> {
  if (typeof window === "undefined") return false
  const now = Date.now()
  if (now - lastRefreshAt < REFRESH_COOLDOWN_MS) return true
  // Reserve the slot BEFORE the fetch: instances mounted together call this in
  // the same tick, so a check-after-fetch cooldown would let all of them race
  // through. The slot is not released on failure — the next heartbeat beat
  // (5 min > cooldown) retries, which keeps a failing backend from turning
  // every mount burst into a request storm.
  lastRefreshAt = now
  try {
    const res = await fetch(`${API_URL}/refresh`, {
      method: "POST",
      credentials: "same-origin",
    })
    return res.ok
  } catch {
    return false
  }
}

/**
 * Only same-origin paths may be used as a post-login destination; anything
 * else (absolute URLs, protocol-relative "//host") would be an open redirect.
 */
export function safeNextPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return "/setup"
  }
  return next
}

async function readJson(res: Response): Promise<Record<string, unknown>> {
  try {
    return (await res.json()) as Record<string, unknown>
  } catch {
    return {}
  }
}

function extractError(res: Response, data: Record<string, unknown>, fallback: string): string {
  if (res.status === 429) {
    // The reset cooldown explains itself ("Please wait 45 seconds…"); it is
    // re-phrased in Indonesian ("Tunggu 45 detik") and the login page parses
    // that text to sync its resend timer.
    if (typeof data.detail === "string") {
      const wait = data.detail.match(/wait (\d+) seconds/i)
      if (wait) return `Terlalu sering mencoba. Tunggu ${wait[1]} detik sebelum mencoba lagi.`
    }
    const retryAfter = Number(res.headers.get("retry-after"))
    return retryAfter > 0
      ? `Terlalu banyak percobaan. Tunggu ${retryAfter} detik sebelum mencoba lagi.`
      : "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi."
  }
  if (res.status === 422) return "Coba periksa lagi isian formulirmu."
  if (res.status >= 500) return "Layanan sedang tidak tersedia. Coba lagi sebentar lagi."
  return fallback
}

export async function signIn(
  email: string,
  password: string,
): Promise<{ ok: true; user: AuthUser } | { ok: false; error: string }> {
  if (!isValidEmail(email)) return { ok: false, error: "Masukkan alamat email yang valid." }
  if (password.length < 4) return { ok: false, error: "Kata sandi terlalu pendek." }
  if (!isBcryptCompatible(password)) return { ok: false, error: "Kata sandi terlalu panjang." }

  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
    const data = await readJson(res)
    if (!res.ok) {
        return { ok: false, error: extractError(res, data, "Email atau kata sandi salah.") }
    }

    notifyAuthChange()
    return { ok: true, user: data.user as AuthUser }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function signUp(
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!name.trim()) return { ok: false, error: "Masukkan namamu." }
  if (name.trim().length > 100) return { ok: false, error: "Nama maksimal 100 karakter." }
  if (!isValidEmail(email)) return { ok: false, error: "Masukkan alamat email yang valid." }
  if (password.length < 8) return { ok: false, error: "Kata sandi minimal 8 karakter." }
  if (!/[A-Z]/.test(password)) return { ok: false, error: "Kata sandi harus punya minimal satu huruf kapital." }
  if (!/\d/.test(password)) return { ok: false, error: "Kata sandi harus punya minimal satu angka." }
  if (!isBcryptCompatible(password)) return { ok: false, error: "Kata sandi terlalu panjang." }

  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    })
    if (!res.ok) {
        return { ok: false, error: extractError(res, await readJson(res), "Akun belum berhasil dibuat.") }
    }
    
    return { ok: true }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function verifyOtp(
  email: string,
  otpCode: string,
): Promise<{ ok: true; user: AuthUser } | { ok: false; error: string }> {
  try {
    if (!/^\d{6}$/.test(otpCode)) {
      return { ok: false, error: "Masukkan 6 digit kode verifikasi." }
    }
    const res = await fetch(`${API_URL}/verify-otp`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp_code: otpCode })
    })
    const data = await readJson(res)
    if (!res.ok) {
        return { ok: false, error: extractError(res, data, "Kode verifikasi salah atau sudah kedaluwarsa.") }
    }

    notifyAuthChange()
    return { ok: true, user: data.user as AuthUser }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function resendOtp(
  email: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch(`${API_URL}/resend-otp`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    })
    if (!res.ok) {
        return { ok: false, error: extractError(res, await readJson(res), "Kode verifikasi belum berhasil dikirim ulang.") }
    }
    return { ok: true }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function requestPasswordReset(
  email: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isValidEmail(email)) return { ok: false, error: "Masukkan alamat email yang valid." }
  try {
    const res = await fetch(`${API_URL}/forgot-password`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    })
    if (!res.ok) {
      return { ok: false, error: extractError(res, await readJson(res), "Permintaan reset kata sandi belum berhasil.") }
    }
    return { ok: true }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function verifyResetPasswordCode(
  email: string,
  otpCode: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!/^\d{6}$/.test(otpCode)) {
    return { ok: false, error: "Masukkan 6 digit kode reset." }
  }
  try {
    const res = await fetch(`${API_URL}/verify-reset-otp`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp_code: otpCode })
    })
    if (!res.ok) {
      return { ok: false, error: extractError(res, await readJson(res), "Kode reset salah atau sudah kedaluwarsa.") }
    }
    return { ok: true }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function confirmPasswordReset(
  email: string,
  otpCode: string,
  newPassword: string,
): Promise<{ ok: true; detail: string } | { ok: false; error: string }> {
  if (newPassword.length < 8) return { ok: false, error: "Kata sandi minimal 8 karakter." }
  if (!/[A-Z]/.test(newPassword)) return { ok: false, error: "Kata sandi harus punya minimal satu huruf kapital." }
  if (!/\d/.test(newPassword)) return { ok: false, error: "Kata sandi harus punya minimal satu angka." }
  if (!isBcryptCompatible(newPassword)) return { ok: false, error: "Kata sandi terlalu panjang." }
  if (!/^\d{6}$/.test(otpCode)) return { ok: false, error: "Masukkan 6 digit kode reset." }

  try {
    const res = await fetch(`${API_URL}/reset-password`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp_code: otpCode, new_password: newPassword })
    })
    const data = await readJson(res)
    if (!res.ok) {
      return { ok: false, error: extractError(res, data, "Kata sandi belum berhasil direset.") }
    }
    return { ok: true, detail: typeof data.detail === "string" ? data.detail : "Kata sandi berhasil direset." }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}

export async function signOut(): Promise<boolean> {
  if (typeof window === "undefined") return false

  try {
    const res = await fetch(`${API_URL}/logout`, {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
    })
    if (!res.ok) return false
    notifyAuthChange()
    return true
  } catch {
    return false
  }
}

export async function signInDemo(): Promise<
  { ok: true; user: AuthUser } | { ok: false; error: string }
> {
  try {
    const res = await fetch(`${API_URL}/demo`, {
      method: "POST",
      credentials: "same-origin",
    })
    const data = await readJson(res)
    if (!res.ok) {
      return {
        ok: false,
        error: extractError(res, data, "Akun demo sedang tidak tersedia. Coba lagi sebentar lagi."),
      }
    }

    notifyAuthChange()
    return { ok: true, user: data.user as AuthUser }
  } catch {
    return { ok: false, error: "Gagal terhubung ke server. Periksa koneksi internetmu, lalu coba lagi." }
  }
}
