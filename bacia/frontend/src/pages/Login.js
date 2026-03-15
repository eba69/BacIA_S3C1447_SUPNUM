import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', password: '', serie: 'C', niveau: 'Terminale' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        if (!form.nom || !form.prenom) { setError('Nom et prenom requis'); setLoading(false); return; }
        await register(form);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion. Verifiez vos informations.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* LEFT */}
      <div className="login-left">
        <div style={{ maxWidth: 460 }}>
          <div className="login-logo">🎓 BacIA</div>
          <div className="login-tagline">Ton assistant intelligent<br />pour reussir le baccalaureat</div>
          <div style={{ marginBottom: 28, height: 2, width: 60, background: 'rgba(255,255,255,0.3)', borderRadius: 99 }}></div>
          {[
            'Cours complets en Maths, Physique et Sc. Naturelles',
            'Quiz interactifs et annales corrigees du bac mauritanien',
            'Assistant IA disponible 24h/24 pour repondre a tes questions',
            'Planning de revision personnalise et suivi de progression',
          ].map((f, i) => (
            <div key={i} className="login-feature">
              <div className="login-feature-dot"></div>
              <span>{f}</span>
            </div>
          ))}
          <div style={{ marginTop: 30, padding: '12px 16px', background: 'rgba(255,255,255,0.08)', borderRadius: 10, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
            <strong style={{ color: 'white' }}>Demo :</strong> email = <code style={{ background: 'rgba(255,255,255,0.15)', padding: '1px 5px', borderRadius: 4 }}>demo</code> &nbsp; mot de passe = <code style={{ background: 'rgba(255,255,255,0.15)', padding: '1px 5px', borderRadius: 4 }}>demo</code>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="login-right">
        <div className="login-form">
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 4 }}>
              {mode === 'login' ? 'Connexion' : 'Inscription'}
            </div>
            <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>
              {mode === 'login' ? 'Acces a ton espace de revision' : 'Creer ton compte BacIA'}
            </div>
          </div>

          {error && (
            <div style={{ background: 'var(--red-light)', color: 'var(--red)', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16, border: '0.5px solid var(--red)' }}>
              {error}
            </div>
          )}

          <form onSubmit={submit}>
            {mode === 'register' && (
              <div className="grid-2" style={{ gap: 12, marginBottom: 0 }}>
                <div className="form-group">
                  <label className="form-label">Prenom</label>
                  <input className="form-input" value={form.prenom} onChange={e => set('prenom', e.target.value)} placeholder="Mohamed" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Nom</label>
                  <input className="form-input" value={form.nom} onChange={e => set('nom', e.target.value)} placeholder="Ould Ahmed" required />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email (ou "demo")</label>
              <input className="form-input" type="text" value={form.email} onChange={e => set('email', e.target.value)} placeholder="demo" required />
            </div>

            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <input className="form-input" type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" required />
            </div>

            {mode === 'register' && (
              <div className="grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Serie</label>
                  <select className="form-select" value={form.serie} onChange={e => set('serie', e.target.value)}>
                    <option value="C">Serie C</option>
                    <option value="D">Serie D</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Niveau</label>
                  <select className="form-select" value={form.niveau} onChange={e => set('niveau', e.target.value)}>
                    <option value="Premiere">Premiere</option>
                    <option value="Terminale">Terminale</option>
                  </select>
                </div>
              </div>
            )}

            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} disabled={loading}>
              {loading ? <><div className="loading-spinner" style={{ width: 18, height: 18, borderWidth: 2 }}></div> Chargement...</> : (mode === 'login' ? 'Se connecter' : "S'inscrire")}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--gray-500)' }}>
            {mode === 'login' ? "Pas encore de compte ?" : "Deja inscrit ?"}
            <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
              style={{ background: 'none', border: 'none', color: 'var(--indigo)', fontWeight: 600, cursor: 'pointer', marginLeft: 5 }}>
              {mode === 'login' ? "S'inscrire" : 'Se connecter'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
