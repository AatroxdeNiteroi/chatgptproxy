import { useMemo, useState } from 'react'
import { api } from '../api.js'

const DAY_HINTS = { 24: 'chegada ✈️', 31: 'volta ✈️' }
const CATEGORY_ORDER = ['Comida', 'Passeio', 'Cidade', 'Livre']

const EMOJIS = ['📌', '☕', '🍰', '🍽️', '🫕', '🚗', '🚠', '🚡', '⛷️', '🥾', '⛴️', '🍫', '🍺', '🛍️', '🏛️', '🌅', '🛋️', '🎿', '🐎', '🎣', '📸', '🧗']

export default function ItineraryTab({ state, setState }) {
  const { programs, schedule, tripDays } = state
  const [dragOverDay, setDragOverDay] = useState(null)
  const [showNew, setShowNew] = useState(false)

  const byDay = useMemo(() => {
    const map = Object.fromEntries(tripDays.map((d) => [d, []]))
    for (const item of schedule) map[item.day]?.push(item)
    for (const d of tripDays) map[d].sort((a, b) => a.order - b.order)
    return map
  }, [schedule, tripDays])

  const groupedPrograms = useMemo(() => {
    const groups = {}
    for (const p of programs) (groups[p.category] ??= []).push(p)
    return Object.entries(groups).sort(
      ([a], [b]) =>
        (CATEGORY_ORDER.indexOf(a) + 1 || 99) - (CATEGORY_ORDER.indexOf(b) + 1 || 99),
    )
  }, [programs])

  // ---------------------------------------------------------- mutations

  async function dropOnDay(e, day) {
    e.preventDefault()
    setDragOverDay(null)
    const programData = e.dataTransfer.getData('application/x-program')
    const scheduleId = e.dataTransfer.getData('application/x-schedule')

    if (programData) {
      const p = JSON.parse(programData)
      const item = await api.addToDay({
        day,
        title: p.title,
        emoji: p.emoji,
        notes: p.notes || '',
        programId: p.id,
      })
      setState((s) => ({ ...s, schedule: [...s.schedule, item] }))
    } else if (scheduleId) {
      const moving = schedule.find((i) => i.id === scheduleId)
      if (!moving) return
      const last = byDay[day].filter((i) => i.id !== scheduleId).at(-1)
      const order = (last?.order ?? 0) + 1
      setState((s) => ({
        ...s,
        schedule: s.schedule.map((i) => (i.id === scheduleId ? { ...i, day, order } : i)),
      }))
      await api.patchItem(scheduleId, { day, order })
    }
  }

  async function dropOnItem(e, target) {
    e.preventDefault()
    e.stopPropagation()
    setDragOverDay(null)
    const scheduleId = e.dataTransfer.getData('application/x-schedule')
    const programData = e.dataTransfer.getData('application/x-program')

    const dayItems = byDay[target.day]
    const idx = dayItems.findIndex((i) => i.id === target.id)
    const prev = dayItems[idx - 1]
    const order = prev ? (prev.order + target.order) / 2 : target.order - 1

    if (programData) {
      const p = JSON.parse(programData)
      const item = await api.addToDay({
        day: target.day,
        title: p.title,
        emoji: p.emoji,
        notes: p.notes || '',
        programId: p.id,
      })
      setState((s) => ({
        ...s,
        schedule: [...s.schedule.filter((i) => i.id !== item.id), { ...item, order }],
      }))
      await api.patchItem(item.id, { order })
    } else if (scheduleId && scheduleId !== target.id) {
      setState((s) => ({
        ...s,
        schedule: s.schedule.map((i) =>
          i.id === scheduleId ? { ...i, day: target.day, order } : i,
        ),
      }))
      await api.patchItem(scheduleId, { day: target.day, order })
    }
  }

  async function toggleDone(item) {
    setState((s) => ({
      ...s,
      schedule: s.schedule.map((i) => (i.id === item.id ? { ...i, done: !i.done } : i)),
    }))
    await api.patchItem(item.id, { done: !item.done })
  }

  async function removeItem(item) {
    setState((s) => ({ ...s, schedule: s.schedule.filter((i) => i.id !== item.id) }))
    await api.removeItem(item.id)
  }

  async function deleteProgram(p) {
    if (!confirm(`Remover "${p.title}" da biblioteca? (não afeta o que já está nos dias)`)) return
    setState((s) => ({ ...s, programs: s.programs.filter((x) => x.id !== p.id) }))
    await api.deleteProgram(p.id)
  }

  async function createProgram(data) {
    const p = await api.createProgram(data)
    setState((s) => ({ ...s, programs: [...s.programs, p] }))
    setShowNew(false)
  }

  // ---------------------------------------------------------- render

  return (
    <div className="itinerary-layout">
      <aside className="library">
        <div className="library-head">
          <h2>🎒 Programas</h2>
          <button className="btn-primary" onClick={() => setShowNew(true)}>+ Criar</button>
        </div>
        <p className="library-hint">Arraste um card para qualquer dia — pode repetir à vontade.</p>

        {groupedPrograms.map(([category, items]) => (
          <section key={category} className="library-group">
            <h3>{category}</h3>
            {items.map((p) => (
              <div
                key={p.id}
                className="program-card"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/x-program', JSON.stringify(p))
                  e.dataTransfer.effectAllowed = 'copy'
                }}
              >
                <span className="program-emoji" aria-hidden>{p.emoji}</span>
                <span className="program-text">
                  <strong>{p.title}</strong>
                  {p.notes && <small>{p.notes}</small>}
                </span>
                <button
                  className="icon-btn"
                  title="Remover da biblioteca"
                  onClick={() => deleteProgram(p)}
                >
                  ✕
                </button>
              </div>
            ))}
          </section>
        ))}
      </aside>

      <div className="board">
        {tripDays.map((day) => {
          const items = byDay[day]
          const done = items.filter((i) => i.done).length
          return (
            <section
              key={day}
              className={`day-col ${dragOverDay === day ? 'drag-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                setDragOverDay(day)
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setDragOverDay(null)
              }}
              onDrop={(e) => dropOnDay(e, day)}
            >
              <header className="day-head">
                <div>
                  <span className="day-num">{day}</span>
                  <span className="day-hint">{DAY_HINTS[day] ?? ''}</span>
                </div>
                {items.length > 0 && (
                  <span className={`day-progress ${done === items.length ? 'complete' : ''}`}>
                    {done}/{items.length}
                  </span>
                )}
              </header>

              <div className="day-items">
                {items.length === 0 && (
                  <p className="day-empty">Solte um programa aqui</p>
                )}
                {items.map((item) => (
                  <article
                    key={item.id}
                    className={`day-item ${item.done ? 'done' : ''}`}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-schedule', item.id)
                      e.dataTransfer.effectAllowed = 'move'
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => dropOnItem(e, item)}
                  >
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={item.done}
                        onChange={() => toggleDone(item)}
                      />
                      <span className="checkmark" aria-hidden>✓</span>
                    </label>
                    <span className="day-item-text">
                      <strong>{item.emoji} {item.title}</strong>
                      {item.notes && <small>{item.notes}</small>}
                    </span>
                    <button className="icon-btn" title="Remover do dia" onClick={() => removeItem(item)}>
                      ✕
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {showNew && <NewProgramModal onCreate={createProgram} onClose={() => setShowNew(false)} />}
    </div>
  )
}

function NewProgramModal({ onCreate, onClose }) {
  const [title, setTitle] = useState('')
  const [emoji, setEmoji] = useState('📌')
  const [category, setCategory] = useState('Passeio')
  const [notes, setNotes] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onCreate({ title: title.trim(), emoji, category, notes: notes.trim() })
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>✨ Novo programa</h2>

        <label className="field">
          <span>Nome</span>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex.: Trilha ao Refugio Frey"
          />
        </label>

        <label className="field">
          <span>Emoji</span>
          <div className="emoji-grid">
            {EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                className={`emoji-opt ${emoji === em ? 'active' : ''}`}
                onClick={() => setEmoji(em)}
              >
                {em}
              </button>
            ))}
          </div>
        </label>

        <label className="field">
          <span>Categoria</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {[...CATEGORY_ORDER, 'Outro'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Notas (opcional)</span>
          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex.: levar casaco, reservar antes…"
          />
        </label>

        <div className="modal-actions">
          <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn-primary" disabled={!title.trim()}>Criar programa</button>
        </div>
      </form>
    </div>
  )
}
