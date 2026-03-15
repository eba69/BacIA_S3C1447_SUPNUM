// Planning.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MAT_COLORS = { 'Maths': 'ev-math', 'Physique': 'ev-phys', 'Sciences Naturelles': 'ev-bio' };

export function Planning() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ titre: '', matiere: 'Maths', dateDebut: '', dureeMin: 60, notes: '' });
  const [loading, setLoading] = useState(true);
  const today = new Date();

  const getWeekDays = () => {
    const days = [];
    const curr = new Date(today);
    const day = curr.getDay() || 7;
    curr.setDate(curr.getDate() - day + 1);
    for (let i = 0; i < 7; i++) {
      days.push(new Date(curr));
      curr.setDate(curr.getDate() + 1);
    }
    return days;
  };

  const weekDays = getWeekDays();

  useEffect(() => {
    const debut = weekDays[0].toISOString();
    const fin = weekDays[6].toISOString();
    axios.get(`/api/planning?debut=${debut}&fin=${fin}`)
      .then(r => setEvents(r.data.events || []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const getEventsForDay = (date) => {
    return events.filter(e => {
      const ed = new Date(e.dateDebut);
      return ed.toDateString() === date.toDateString();
    });
  };

  const addEvent = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/planning', form);
      setEvents(ev => [...ev, res.data.event]);
      setShowForm(false);
      setForm({ titre: '', matiere: 'Maths', dateDebut: '', dureeMin: 60, notes: '' });
    } catch {}
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Planning de revision</div>
          <div className="page-sub">Semaine du {weekDays[0].toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })} au {weekDays[6].toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
        </div>
        <div className="topbar-right">
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M12 5v14M5 12h14"/></svg>
            Ajouter
          </button>
        </div>
      </div>

      <div className="page-content">
        {showForm && (
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header"><div className="card-title">Nouvelle session de revision</div></div>
            <div className="card-body">
              <form onSubmit={addEvent}>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Titre</label>
                    <input className="form-input" required value={form.titre} onChange={e => setForm(f => ({...f, titre: e.target.value}))} placeholder="Ex: Revision Derivation" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Matiere</label>
                    <select className="form-select" value={form.matiere} onChange={e => setForm(f => ({...f, matiere: e.target.value}))}>
                      <option>Maths</option><option>Physique</option><option value="Sciences Naturelles">Sciences Naturelles</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date & Heure</label>
                    <input className="form-input" type="datetime-local" required value={form.dateDebut} onChange={e => setForm(f => ({...f, dateDebut: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duree (minutes)</label>
                    <input className="form-input" type="number" min="15" max="240" value={form.dureeMin} onChange={e => setForm(f => ({...f, dureeMin: parseInt(e.target.value)}))} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary" type="submit">Enregistrer</button>
                  <button className="btn btn-ghost" type="button" onClick={() => setShowForm(false)}>Annuler</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {[['#DBEAFE','#1D4ED8','Maths'],['#FCE7F3','#9D174D','Physique'],['#DCFCE7','#166534','Sc. Nat.']].map(([bg,c,l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: bg }}></div>
                <span style={{ fontSize: 11, color: 'var(--gray-600)' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="calendar-grid">
          {DAYS.map(d => <div key={d} className="cal-day-header">{d}</div>)}
          {weekDays.map((date, i) => {
            const isToday = date.toDateString() === today.toDateString();
            const dayEvents = getEventsForDay(date);
            return (
              <div key={i} className={`cal-day ${isToday ? 'today' : ''}`}>
                <div className="cal-day-num">{date.getDate()}</div>
                {dayEvents.map(ev => (
                  <div key={ev.id} className={`cal-event ${MAT_COLORS[ev.matiere] || 'ev-math'}`} title={ev.titre}>
                    {ev.titre}
                  </div>
                ))}
                {dayEvents.length === 0 && isToday && (
                  <div style={{ fontSize: 9, color: 'var(--indigo)', opacity: 0.7 }}>Aujourd'hui</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">💡 Suggestion IA — Planning personnalise</div>
            <span className="badge badge-indigo">Nouveau</span>
          </div>
          <div className="card-body">
            <p style={{ fontSize: 13, color: 'var(--gray-600)', marginBottom: 12, lineHeight: 1.7 }}>
              D'apres vos performances, la <strong>Physique necessite plus d'attention</strong>. Je vous suggere d'ajouter 2 sessions supplementaires cette semaine. La regularite (sessions courtes repetees) est plus efficace que les longues sessions de bourrage.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>Ajouter une session</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Planning;
