import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const BAC_DATE = new Date('2026-06-11');
const daysLeft = () => Math.ceil((BAC_DATE - new Date()) / (1000 * 60 * 60 * 24));

const matieres = [
  { name: 'Maths', icon: '∑', bg: '#DBEAFE', color: '#1D4ED8', prog: 72, key: 'Maths' },
  { name: 'Physique', icon: '⚛', bg: '#FCE7F3', color: '#9D174D', prog: 55, key: 'Physique' },
  { name: 'Sc. Naturelles', icon: '🧬', bg: '#DCFCE7', color: '#166534', prog: 40, key: 'Sciences Naturelles' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, corrects: 0, tauxReussite: 0, points: 0 });
  const [cours, setCours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/quiz/stats').catch(() => ({ data: { total: 0, corrects: 0, tauxReussite: 0, points: 0 } })),
      axios.get('/api/cours?limit=3').catch(() => ({ data: { cours: [] } })),
    ]).then(([statsRes, coursRes]) => {
      setStats(statsRes.data);
      setCours(coursRes.data.cours?.slice(0, 3) || []);
    }).finally(() => setLoading(false));
  }, []);

  const initials = `${user?.prenom?.[0] || ''}${user?.nom?.[0] || ''}`.toUpperCase();

  if (loading) return (
    <div className="loading-page">
      <div className="loading-spinner"></div>
    </div>
  );

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Bonjour {user?.prenom} 👋</div>
          <div className="page-sub">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} — Bac dans {daysLeft()} jours
          </div>
        </div>
        <div className="topbar-right">
          <div className="icon-btn">
            <svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </div>
          <div className="avatar av-indigo" style={{ cursor: 'pointer' }} onClick={() => navigate('/profil')}>{initials}</div>
          <span className="badge badge-indigo">Serie {user?.serie}</span>
        </div>
      </div>

      <div className="page-content">
        {/* KPI */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: '#DBEAFE' }}>
              <svg viewBox="0 0 24 24" stroke="#1D4ED8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </div>
            <div className="kpi-value">{stats.points} pts</div>
            <div className="kpi-label">Points gagnes</div>
            <div className="kpi-trend trend-up">↑ En progression</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: '#F5F3FF' }}>
              <svg viewBox="0 0 24 24" stroke="#7C3AED"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <div className="kpi-value">{stats.corrects}</div>
            <div className="kpi-label">Quiz reussis</div>
            <div className="kpi-trend trend-up">/ {stats.total} total</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: 'var(--cyan-light)' }}>
              <svg viewBox="0 0 24 24" stroke="var(--cyan)"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </div>
            <div className="kpi-value">{stats.tauxReussite}%</div>
            <div className="kpi-label">Taux de reussite</div>
            <div className={`kpi-trend ${stats.tauxReussite >= 50 ? 'trend-up' : 'trend-down'}`}>
              {stats.tauxReussite >= 70 ? '↑ Excellent' : stats.tauxReussite >= 50 ? '→ Bien' : '↓ A ameliorer'}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: 'var(--orange-light)' }}>
              <svg viewBox="0 0 24 24" stroke="var(--orange)"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg>
            </div>
            <div className="kpi-value" style={{ color: daysLeft() < 30 ? 'var(--red)' : 'var(--gray-800)' }}>{daysLeft()}</div>
            <div className="kpi-label">Jours avant le bac</div>
            <div className="kpi-trend trend-down">11 juin 2026</div>
          </div>
        </div>

        <div className="grid-2">
          {/* MATIERES */}
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Mes matieres</div>
            <div className="grid-3">
              {matieres.map(m => (
                <div key={m.key} className="subject-card" onClick={() => navigate(`/cours?matiere=${m.key}`)}>
                  <div className="subject-icon" style={{ background: m.bg }}>{m.icon}</div>
                  <div className="subject-name">{m.name}</div>
                  <div className="subject-count">Serie {user?.serie}</div>
                  <div className="progress-bg"><div className="progress-fill" style={{ width: `${m.prog}%`, background: m.color }}></div></div>
                  <div style={{ fontSize: 10, color: m.color, marginTop: 4 }}>{m.prog}%</div>
                </div>
              ))}
            </div>

            {/* QUICK ACTIONS */}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Actions rapides</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { label: 'Commencer un quiz', icon: '🎯', color: 'var(--indigo)', path: '/quiz' },
                  { label: 'Poser une question a l\'IA', icon: '🤖', color: 'var(--violet)', path: '/assistant' },
                  { label: 'Voir mon planning', icon: '📅', color: 'var(--cyan)', path: '/planning' },
                ].map((a, i) => (
                  <button key={i} onClick={() => navigate(a.path)}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'white', border: '0.5px solid var(--gray-200)', borderRadius: 9, cursor: 'pointer', fontSize: 13, fontWeight: 500, color: 'var(--gray-700)', textAlign: 'left', transition: 'all 0.15s' }}
                    onMouseOver={e => e.currentTarget.style.borderColor = a.color}
                    onMouseOut={e => e.currentTarget.style.borderColor = 'var(--gray-200)'}
                  >
                    <span style={{ fontSize: 18 }}>{a.icon}</span> {a.label}
                    <span style={{ marginLeft: 'auto', color: 'var(--gray-400)' }}>→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* COURS RECENTS */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Cours disponibles</div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/cours')}>Voir tout →</button>
            </div>
            <div className="card">
              <div className="card-body" style={{ padding: 0 }}>
                {cours.length === 0 ? (
                  <div className="empty-state"><div className="empty-state-icon">📚</div><div className="empty-state-text">Aucun cours charge</div><div className="empty-state-sub">Lancez le seed de la base de donnees</div></div>
                ) : cours.map(c => {
                  const colors = { 'Maths': '#DBEAFE', 'Physique': '#FCE7F3', 'Sciences Naturelles': '#DCFCE7' };
                  const textColors = { 'Maths': '#1D4ED8', 'Physique': '#9D174D', 'Sciences Naturelles': '#166534' };
                  return (
                    <div key={c.id} onClick={() => navigate(`/cours/${c.id}`)}
                      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderBottom: '0.5px solid var(--gray-100)', cursor: 'pointer', transition: 'background 0.15s' }}
                      onMouseOver={e => e.currentTarget.style.background = 'var(--gray-50)'}
                      onMouseOut={e => e.currentTarget.style.background = 'white'}
                    >
                      <div style={{ width: 36, height: 36, borderRadius: 9, background: colors[c.matiere] || '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                        {c.matiere === 'Maths' ? '∑' : c.matiere === 'Physique' ? '⚛' : '🧬'}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--gray-800)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.titre}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>{c.dureeMin} min</div>
                      </div>
                      <span className="badge" style={{ background: colors[c.matiere] || '#F3F4F6', color: textColors[c.matiere] || 'var(--gray-600)' }}>{c.matiere}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MOTIVATION */}
            <div style={{ marginTop: 12, padding: '14px 16px', background: 'var(--indigo-light)', border: '0.5px solid var(--indigo)', borderRadius: 10, borderLeft: '3px solid var(--indigo)' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--indigo)', marginBottom: 4 }}>💡 Conseil du jour</div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)', lineHeight: 1.6 }}>
                Revise par sessions de 45 minutes avec des pauses de 10 minutes. La methode Pomodoro augmente la retention de 40% selon les etudes pedagogiques.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
