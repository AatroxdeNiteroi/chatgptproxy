import { useCallback, useEffect, useState } from 'react'
import { api } from './api.js'
import MapTab from './components/MapTab.jsx'
import ItineraryTab from './components/ItineraryTab.jsx'

const TABS = [
  { id: 'mapa', label: 'Mapa', icon: '🗺️' },
  { id: 'roteiro', label: 'Roteiro', icon: '🗓️' },
]

export default function App() {
  const [tab, setTab] = useState('mapa')
  const [state, setState] = useState(null)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    try {
      setState(await api.getState())
      setError(null)
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const doneCount = state?.schedule.filter((i) => i.done).length ?? 0
  const totalCount = state?.schedule.length ?? 0

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-peak" aria-hidden>🏔️</span>
            <div>
              <h1>Bariloche</h1>
              <p className="brand-sub">Viagem · dias 24 → 31 · Patagônia Argentina</p>
            </div>
          </div>

          <nav className="tabs" role="tablist" aria-label="Seções">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className={`tab ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                <span aria-hidden>{t.icon}</span> {t.label}
                {t.id === 'roteiro' && totalCount > 0 && (
                  <span className="tab-badge">{doneCount}/{totalCount}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
        <div className="header-ridge" aria-hidden />
      </header>

      {error && (
        <div className="error-banner">
          ⚠️ {error} — o backend está rodando? <button onClick={refresh}>Tentar de novo</button>
        </div>
      )}

      {!state && !error && <div className="loading">Carregando a Patagônia… 🏔️</div>}

      {state && (
        <main className="content">
          {tab === 'mapa' && <MapTab state={state} setState={setState} />}
          {tab === 'roteiro' && <ItineraryTab state={state} setState={setState} />}
        </main>
      )}
    </div>
  )
}
