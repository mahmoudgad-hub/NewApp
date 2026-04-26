import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE = 'http://localhost:8080/api'

export function useApi(endpoint) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get(`${API_BASE}${endpoint}`)
      .then(res => setData(res.data.data))
      .catch(() => setError('Failed to fetch data'))
      .finally(() => setLoading(false))
  }, [endpoint])

  return { data, loading, error }
}
