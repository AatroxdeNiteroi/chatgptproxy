import { useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { api, haversineKm, fmtKm } from '../api.js'

const pinIcon = (emoji, kind) =>
  L.divIcon({
    className: '',
    html: `<div class="pin pin-${kind}"><span>${emoji}</span></div>`,
    iconSize: [40, 48],
    iconAnchor: [20, 46],
    popupAnchor: [0, -44],
  })

const HOTEL_ICON = pinIcon('🏠', 'hotel')
const CAFE_ICON = pinIcon('☕', 'cafe')
const ATRACAO_ICON = pinIcon('⭐', 'atracao')

const FILTERS = [
  { id: 'all', label: 'Tudo' },
  { id: 'cafe', label: '☕ Café da manhã' },
  { id: 'atracao', label: '⭐ Tradicionais' },
]

function FlyTo({ target }) {
  const map = useMap()
  if (target) map.flyTo([target.lat, target.lng], target.zoom ?? 14, { duration: 0.8 })
  return null
}

export default function MapTab({ state, setState }) {
  const { settings, places } = state
  const hotel = { lat: settings.lat, lng: settings.lng }

  const [filter, setFilter] = useState('all')
  const [flyTarget, setFlyTarget] = useState(null)
  const [editing, setEditing] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState(null)
  const markerRefs = useRef({})

  const visiblePlaces = useMemo(
    () => places.filter((p) => filter === 'all' || p.category === filter),
    [places, filter],
  )

  const sortedPlaces = useMemo(
    () =>
      [...visiblePlaces]
        .map((p) => ({ ...p, km: haversineKm(hotel, p) }))
        .sort((a, b) => a.km - b.km),
    [visiblePlaces, settings.lat, settings.lng],
  )

  async function search(e) {
    e.preventDefault()
    if (!query.trim()) return
    setSearching(true)
    setSearchError(null)
    try {
      const found = await api.geocode(query)
      setResults(found)
      if (found.length === 0) setSearchError('Nenhum endereço encontrado — tente incluir "Bariloche".')
    } catch (err) {
      setSearchError(err.message)
    } finally {
      setSearching(false)
    }
  }

  async function pickResult(r) {
    const newSettings = {
      hotelName: settings.hotelName,
      address: r.label,
      lat: r.lat,
      lng: r.lng,
    }
    const saved = await api.saveSettings(newSettings)
    setState({ ...state, settings: saved })
    setResults([])
    setQuery('')
    setEditing(false)
    setFlyTarget({ lat: r.lat, lng: r.lng, zoom: 15 })
  }

  function focusPlace(p) {
    setFlyTarget({ lat: p.lat, lng: p.lng, zoom: 15 })
    setTimeout(() => markerRefs.current[p.id]?.openPopup(), 850)
  }

  return (
    <div className="map-layout">
      <aside className="map-side">
        <section className="hotel-card">
          <div className="hotel-card-head">
            <span className="hotel-emoji" aria-hidden>🏠</span>
            <div>
              <h2>{settings.hotelName}</h2>
              <p className="hotel-address">{settings.address}</p>
            </div>
          </div>
          <button className="btn-ghost" onClick={() => setEditing((v) => !v)}>
            {editing ? 'Fechar' : '✏️ Trocar endereço da base'}
          </button>

          {editing && (
            <form className="geocode" onSubmit={search}>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex.: Av. Bustillo 3000, Bariloche"
              />
              <button className="btn-primary" disabled={searching}>
                {searching ? 'Buscando…' : 'Buscar'}
              </button>
              {searchError && <p className="geocode-error">{searchError}</p>}
              {results.length > 0 && (
                <ul className="geocode-results">
                  {results.map((r, i) => (
                    <li key={i}>
                      <button type="button" onClick={() => pickResult(r)}>
                        📍 {r.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </form>
          )}
        </section>

        <div className="filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={`chip ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="place-list">
          {sortedPlaces.map((p) => (
            <li key={p.id}>
              <button className="place-item" onClick={() => focusPlace(p)}>
                <span className={`place-dot ${p.category}`} aria-hidden>
                  {p.category === 'cafe' ? '☕' : '⭐'}
                </span>
                <span className="place-text">
                  <strong>{p.name}</strong>
                  <small>{p.area}</small>
                </span>
                <span className="place-km">{fmtKm(p.km)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="map-note">Distâncias em linha reta a partir da base · pontos aproximados</p>
      </aside>

      <div className="map-wrap">
        <MapContainer
          bounds={L.latLngBounds([[hotel.lat, hotel.lng], ...places.map((p) => [p.lat, p.lng])])}
          boundsOptions={{ padding: [40, 40] }}
          scrollWheelZoom
          className="leaflet-root"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FlyTo target={flyTarget} />

          <Marker position={[hotel.lat, hotel.lng]} icon={HOTEL_ICON} zIndexOffset={1000}>
            <Popup>
              <strong>{settings.hotelName}</strong>
              <br />
              <small>{settings.address}</small>
              <br />
              <em>Sua base na viagem 🏔️</em>
            </Popup>
          </Marker>

          {visiblePlaces.map((p) => (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={p.category === 'cafe' ? CAFE_ICON : ATRACAO_ICON}
              ref={(ref) => {
                if (ref) markerRefs.current[p.id] = ref
              }}
            >
              <Popup>
                <strong>{p.name}</strong>
                <br />
                <small>{p.area} · {fmtKm(haversineKm(hotel, p))} da base</small>
                <p className="popup-desc">{p.desc}</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <div className="map-legend">
          <span><i className="legend-pin hotel" /> Base (hotel)</span>
          <span><i className="legend-pin cafe" /> Café da manhã</span>
          <span><i className="legend-pin atracao" /> Programas tradicionais</span>
        </div>
      </div>
    </div>
  )
}
