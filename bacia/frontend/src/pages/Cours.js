import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const COLORS = {
  'Maths': { bg: '#DBEAFE', text: '#1D4ED8', icon: '∑', badge: 'badge-indigo' },
  'Physique': { bg: '#FCE7F3', text: '#9D174D', icon: '⚛', badge: 'badge-violet' },
  'Sciences Naturelles': { bg: '#DCFCE7', text: '#166534', icon: '🧬', badge: 'badge-green' },
};

export default function Cours() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [cours, setCours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(params.get('matiere') || 'Tout');

  useEffect(() => {
    const q = filter !== 'Tout' ? `?matiere=${encodeURIComponent(filter)}` : '';
    axios.get(`/api/cours${q}`)
      .then(r => setCours(r.data.cours || []))
      .catch(() => setCours([]))
      .finally(() => setLoading(false));
  }, [filter]);

  const filtered = cours.filter(c =>
    c.titre.toLowerCase().includes(search.toLowerCase()) ||
    c.matiere.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Bibliotheque de cours</div>
          <div className="page-sub">{filtered.length} cours disponibles • Series C & D</div>
        </div>
        <div className="topbar-right">
          <div className="search-box">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input placeholder="Rechercher un cours..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="page-content">
        <div className="filter-row">
          {['Tout', 'Maths', 'Physique', 'Sciences Naturelles'].map(f => (
            <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        {loading ? (
          <div className="loading-page" style={{ height: 300 }}><div className="loading-spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state" style={{ height: 300 }}>
            <div className="empty-state-icon">📚</div>
            <div className="empty-state-text">Aucun cours trouve</div>
            <div className="empty-state-sub">Modifiez votre recherche ou lancez le seed</div>
          </div>
        ) : (
          <div className="table-wrap">
            <div className="table-top">
              <div className="card-title">Chapitres disponibles</div>
              <span className="badge badge-indigo">{filtered.length} cours</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Chapitre</th><th>Matiere</th><th>Duree</th><th>Contenu</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => {
                  const mc = COLORS[c.matiere] || {};
                  return (
                    <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/cours/${c.id}`)}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 34, height: 34, borderRadius: 9, background: mc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                            {mc.icon}
                          </div>
                          <div>
                            <div style={{ fontWeight: 500 }}>{c.titre}</div>
                            <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>{c.description?.slice(0, 60)}...</div>
                          </div>
                        </div>
                      </td>
                      <td><span className={`badge ${mc.badge}`}>{c.matiere}</span></td>
                      <td>{c.dureeMin} min</td>
                      <td>
                        <div style={{ display: 'flex', gap: 5 }}>
                          <span className="badge badge-gray">Cours</span>
                          <span className="badge badge-gray">Resume</span>
                        </div>
                      </td>
                      <td>
                        <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); navigate(`/cours/${c.id}`); }}>
                          Ouvrir →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
