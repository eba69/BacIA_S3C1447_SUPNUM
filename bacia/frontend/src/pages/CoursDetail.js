// CoursDetail.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function CoursDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cours, setCours] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/cours/${id}`)
      .then(r => setCours(r.data.cours))
      .catch(() => navigate('/cours'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const COLORS = {
    'Maths': { bg: '#DBEAFE', text: '#1D4ED8', icon: '∑' },
    'Physique': { bg: '#FCE7F3', text: '#9D174D', icon: '⚛' },
    'Sciences Naturelles': { bg: '#DCFCE7', text: '#166534', icon: '🧬' },
  };

  if (loading) return <div className="loading-page"><div className="loading-spinner"></div></div>;
  if (!cours) return null;
  const mc = COLORS[cours.matiere] || {};

  const renderContent = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h2 key={i} style={{ fontSize: 18, fontWeight: 700, color: mc.text || 'var(--gray-800)', marginBottom: 8, marginTop: i > 0 ? 20 : 0 }}>{line.slice(2)}</h2>;
      if (line.startsWith('## ')) return <h3 key={i} style={{ fontSize: 15, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6, marginTop: 16 }}>{line.slice(3)}</h3>;
      if (line.startsWith('### ')) return <h4 key={i} style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 4, marginTop: 12 }}>{line.slice(4)}</h4>;
      if (line.startsWith('- ')) return <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 4, fontSize: 13 }}><span style={{ color: mc.text || 'var(--indigo)', flexShrink: 0 }}>•</span><span>{line.slice(2)}</span></div>;
      if (line.trim() === '') return <div key={i} style={{ height: 8 }}></div>;
      return <p key={i} style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 6, color: 'var(--gray-700)' }}>{line}</p>;
    });
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">{cours.titre}</div>
          <div className="page-sub">{cours.matiere} • {cours.dureeMin} min</div>
        </div>
        <div className="topbar-right">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/cours')}>← Retour</button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/assistant')}>Poser une question IA</button>
        </div>
      </div>
      <div className="page-content">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 9, background: mc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{mc.icon}</div>
                  <div><div className="card-title">{cours.titre}</div><div className="card-sub">{cours.description}</div></div>
                </div>
              </div>
              <div className="card-body" style={{ fontFamily: 'inherit' }}>
                {renderContent(cours.contenu)}
              </div>
            </div>
          </div>
          <div>
            {cours.resume && (
              <div className="card" style={{ marginBottom: 12 }}>
                <div className="card-header"><div className="card-title">📝 Resume</div></div>
                <div className="card-body" style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--gray-600)' }}>{cours.resume}</div>
              </div>
            )}
            <div className="card">
              <div className="card-header"><div className="card-title">🤖 Assistant IA</div></div>
              <div className="card-body">
                <p style={{ fontSize: 13, color: 'var(--gray-600)', marginBottom: 12 }}>Tu as une question sur ce cours ? L'assistant IA peut t'aider !</p>
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => navigate('/assistant')}>
                  Poser une question →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
