import { useEffect, useState } from "react"

// .env.development / .env.production
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// GET MoviesAPI path; aborts on unmount or path change
export function useApi<T>(path: string) {
  const [result, setResult] = useState<{ path: string; data?: T; error?: string }>()

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_BASE_URL}${path}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
        return res.json() as Promise<T>
      })
      .then((data) => setResult({ path, data }))
      .catch((err: Error) => {
        if (err.name !== "AbortError") setResult({ path, error: err.message })
      })
    return () => controller.abort()
  }, [path])

  return result?.path === path ? result : { path }
}
