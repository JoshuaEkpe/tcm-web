import { useEffect, useState } from 'react'
import { API_URL } from '../api/client'

export default function Home() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    fetch(`${API_URL}/health/`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('backend not reachable'))
  }, [])

  return (
    <div>
      <h1>The Contour Marketing</h1>
      <p>Backend: {status}</p>
    </div>
  )
}