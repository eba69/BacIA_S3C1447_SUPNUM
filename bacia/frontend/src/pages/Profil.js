import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Profil() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nom: user?.nom || '', prenom: user?.prenom || '', serie: user?.serie || 'C', niveau: user?.niveau || 'Terminale' });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const initials = `${user?.prenom?.[0] || ''}${user?.nom?.[0] || ''}`.toUpperCase();

  const save = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.put('/api/auth/profile', form);
      setUser(res.data.user);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {}
    finally { setLoading(false); }
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Mon profil</div>
          <div className="page-sub">Gestion de votre compte BacIA</div>
        </div>
        <div className="topbar-right">
          <button className="btn btn-danger btn-sm" onClick={() => { logout(); navigate('/login'); }}>Se deconnecter</button>
        </div>
      </div>
      <div className="page-content" style={{ maxWidth: 640 }}>
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--indigo-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, color: 'var(--indigo)' }}>{initials}</div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{user?.prenom} {user?.nom}</div>
                <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>Serie {user?.serie} • {user?.niveau} • {user?.points} pts</div>
              </div>
            </div>
            {saved && <div style={{ background: 'var(--green-light)', color: 'var(--green)', padding: '8px 12px', borderRadius: 7, fontSize: 13, marginBottom: 14 }}>✓ Profil mis a jour avec succes !</div>}
            <form onSubmit={save}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Prenom</label>
                  <input className="form-input" value={form.prenom} onChange={e => setForm(f => ({...f, prenom: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Nom</label>
                  <input className="form-input" value={form.nom} onChange={e => setForm(f => ({...f, nom: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Serie</label>
                  <select className="form-select" value={form.serie} onChange={e => setForm(f => ({...f, serie: e.target.value}))}>
                    <option value="C">Serie C</option>
                    <option value="D">Serie D</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Niveau</label>
                  <select className="form-select" value={form.niveau} onChange={e => setForm(f => ({...f, niveau: e.target.value}))}>
                    <option value="Premiere">Premiere</option>
                    <option value="Terminale">Terminale</option>
                  </select>
                </div>
              </div>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
              </button>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Informations du compte</div></div>
          <div className="card-body">
            <table style={{ width: '100%', fontSize: 13 }}>
              <tbody>
                {[['Email', user?.email],['Role', user?.role],['Points', `${user?.points} pts`],['Serie', `Serie ${user?.serie}`]].map(([k, v]) => (
                  <tr key={k}><td style={{ padding: '8px 0', color: 'var(--gray-400)', width: 140 }}>{k}</td><td style={{ fontWeight: 500 }}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
