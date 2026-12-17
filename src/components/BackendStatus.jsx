import { useEffect, useState } from 'react'
import { API_URL } from '../api/client'

// Small green pill in the footer. It only shows when the Django backend answers /health/.
export default function BackendStatus() {
  const [online, setOnline] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/health/`)
      .then((res) => res.json())
      .then((data) => setOnline(data.status === 'ok'))
      .catch(() => setOnline(false))
  }, [])

  if (!online) return null

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#7fe0a0' }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2ecc71' }} />
      Backend connected
    </span>
  )
}
