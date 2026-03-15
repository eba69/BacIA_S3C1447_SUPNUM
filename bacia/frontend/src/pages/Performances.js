// Performances.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export function Performances() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, corrects: 0, tauxReussite: 0, points: 0 });

  useEffect(() => {
    axios.get('/api/quiz/stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const bars = [
    { label: 'Maths', score: 72, color: 'var(--indigo)' },
    { label: 'Physique', score: 55, color: 'var(--violet)' },
    { label: 'Sciences Nat.', score: 40, color: 'var(--green)' },
  ];

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Mes performances</div>
          <div className="page-sub">Suivi de progression — {user?.prenom} {user?.nom}</div>
        </div>
      </div>
      <div className="page-content">
        <div className="kpi-grid">
          {[
            { val: stats.total, label: 'Quiz effectues', icon: '🎯', color: 'var(--indigo)' },
            { val: stats.corrects, label: 'Bonnes reponses', icon: '✅', color: 'var(--green)' },
            { val: `${stats.tauxReussite}%`, label: 'Taux de reussite', icon: '📊', color: 'var(--cyan)' },
            { val: stats.points, label: 'Points totaux', icon: '⭐', color: 'var(--orange)' },
          ].map((k, i) => (
            <div key={i} className="kpi-card">
              <div style={{ fontSize: 24, marginBottom: 8 }}>{k.icon}</div>
              <div className="kpi-value" style={{ color: k.color }}>{k.val}</div>
              <div className="kpi-label">{k.label}</div>
            </div>
          ))}
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-header"><div className="card-title">Progression par matiere</div></div>
            <div className="card-body">
              {bars.map(b => (
                <div key={b.label} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{b.label}</span>
                    <span style={{ fontSize: 13, color: b.color, fontWeight: 600 }}>{b.score}%</span>
                  </div>
                  <div className="progress-bg">
                    <div className="progress-fill" style={{ width: `${b.score}%`, background: b.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div className="card-title">Objectifs</div></div>
            <div className="card-body">
              {[
                { label: 'Moyenne generale > 12/20', done: stats.tauxReussite >= 60 },
                { label: '50 quiz realises', done: stats.total >= 50 },
                { label: '100 points gagnes', done: stats.points >= 100 },
                { label: 'Tous les cours Maths vus', done: false },
              ].map((obj, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: i < 3 ? '0.5px solid var(--gray-100)' : 'none' }}>
                  <div style={{ width: 20, height: 20, borderRadius: 50, background: obj.done ? 'var(--green)' : 'var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {obj.done && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                  </div>
                  <span style={{ fontSize: 13, color: obj.done ? 'var(--green)' : 'var(--gray-600)' }}>{obj.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Performances;
