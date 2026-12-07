import { useState, useEffect, useCallback } from 'react'
import { fetchVacancies } from '../utils/careersApi'

/**
 * Open vacancies for the careers home. Always fetched fresh on mount — the guide
 * says not to cache the list for more than a few minutes, because a vacancy that
 * closes must disappear.
 *
 * status: 'loading' | 'ready' | 'error'
 */
export default function useVacancies(careersName) {
  const [state, setState] = useState({ status: 'loading', company: '', vacancies: [], error: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctrl = new AbortController()
    fetchVacancies(careersName, ctrl.signal)
      .then(data => setState({
        status: 'ready',
        company: data?.company || '',
        vacancies: data?.vacancies || [],
        error: '',
      }))
      .catch(err => {
        if (err.name === 'AbortError') return
        setState({ status: 'error', company: '', vacancies: [], error: err.message })
      })
    return () => ctrl.abort()
  }, [careersName, attempt])

  const retry = useCallback(() => {
    setState(s => ({ ...s, status: 'loading', error: '' }))
    setAttempt(n => n + 1)
  }, [])

  return { ...state, retry }
}
