import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const SUGGESTIONS = [
  'Explique les suites arithmetiques',
  'Cree une mind map sur la derivation',
  'Fiche de revision sur la genetique',
  'Mind map des lois de Newton',
  'Fiche de revision sur les integrales',
  'Cree une mind map sur l\'optique geometrique',
  'Explique la mitose',
  'Fiche de revision sur les suites',
];

// Composant Mind Map visuel
function MindMap({ data }) {
  if (!data || !data.centre) return null;
  const colors = ['#4F46E5','#7C3AED','#0891B2','#059669','#D97706','#DC2626'];

  return (
    <div style={{ background: 'white', border: '0.5px solid var(--gray-200)', borderRadius: 12, padding: 20, marginTop: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ display: 'inline-block', background: '#1E1B4B', color: 'white', padding: '10px 24px', borderRadius: 99, fontSize: 15, fontWeight: 700 }}>
          {data.centre}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {data.branches.map((branch, i) => (
          <div key={i} style={{ border: `2px solid ${colors[i % colors.length]}`, borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ background: colors[i % colors.length], color: 'white', padding: '8px 14px', fontSize: 13, fontWeight: 600 }}>
              {branch.titre}
            </div>
            <div style={{ padding: '8px 14px' }}>
              {branch.sousPoints.map((sp, j) => (
                <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5, fontSize: 12, color: 'var(--gray-700)' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors[i % colors.length], flexShrink: 0 }}></div>
                  {sp}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <button
          onClick={() => {
            const el = document.createElement('a');
            const content = `MIND MAP: ${data.centre}\n\n${data.branches.map(b => `${b.titre}:\n${b.sousPoints.map(s => '  - ' + s).join('\n')}`).join('\n\n')}`;
            el.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(content);
            el.download = `mindmap_${data.centre.replace(/\s+/g, '_')}.txt`;
            el.click();
          }}
          style={{ background: '#1E1B4B', color: 'white', border: 'none', borderRadius: 7, padding: '6px 14px', fontSize: 12, cursor: 'pointer' }}
        >
          Telecharger Mind Map
        </button>
      </div>
    </div>
  );
}

// Composant Fiche de Revision
function FicheRevision({ data }) {
  if (!data || !data.titre) return null;
  const matiereColors = {
    'maths': '#4F46E5', 'physique': '#7C3AED',
    'sciences naturelles': '#059669', 'sciences_naturelles': '#059669'
  };
  const color = matiereColors[(data.matiere || '').toLowerCase()] || '#4F46E5';

  return (
    <div style={{ background: 'white', border: `2px solid ${color}`, borderRadius: 12, overflow: 'hidden', marginTop: 10 }}>
      {/* Header */}
      <div style={{ background: color, color: 'white', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{data.titre}</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>{data.matiere} • Fiche de revision</div>
        </div>
        <div style={{ fontSize: 22 }}>📋</div>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Definition */}
        {data.definition && (
          <div style={{ background: '#F9FAFB', borderRadius: 8, padding: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: color, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 5 }}>Defintion</div>
            <div style={{ fontSize: 13, color: 'var(--gray-700)', lineHeight: 1.6 }}>{data.definition}</div>
          </div>
        )}

        {/* Formules */}
        {data.formules && data.formules.length > 0 && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: color, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 7 }}>Formules cles</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {data.formules.map((f, i) => (
                <div key={i} style={{ background: '#EEF2FF', color: '#4F46E5', padding: '5px 12px', borderRadius: 7, fontSize: 12, fontFamily: 'monospace', fontWeight: 500 }}>
                  {f}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Points cles */}
        {data.points_cles && data.points_cles.length > 0 && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: color, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 7 }}>Points cles</div>
            {data.points_cles.map((p, i) => (
              <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 5, fontSize: 13, color: 'var(--gray-700)' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i+1}</div>
                {p}
              </div>
            ))}
          </div>
        )}

        {/* Exemple */}
        {data.exemple && (
          <div style={{ background: '#ECFDF5', border: '0.5px solid #059669', borderRadius: 8, padding: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 5 }}>Exemple resolu</div>
            <div style={{ fontSize: 13, color: 'var(--gray-700)', lineHeight: 1.6 }}>{data.exemple}</div>
          </div>
        )}

        {/* Astuce bac */}
        {data.astuce && (
          <div style={{ background: '#FFFBEB', border: '0.5px solid #D97706', borderRadius: 8, padding: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#D97706', marginBottom: 5 }}>Astuce pour le bac</div>
            <div style={{ fontSize: 13, color: 'var(--gray-700)', lineHeight: 1.6 }}>{data.astuce}</div>
          </div>
        )}
      </div>

      {/* Footer download */}
      <div style={{ padding: '10px 16px', borderTop: '0.5px solid var(--gray-100)', textAlign: 'right' }}>
        <button
          onClick={() => {
            const lines = [
              `FICHE DE REVISION — ${data.titre}`,
              `Matiere: ${data.matiere}`,
              '='.repeat(40),
              data.definition ? `\nDEFINITION:\n${data.definition}` : '',
              data.formules?.length ? `\nFORMULES:\n${data.formules.map(f => '  • ' + f).join('\n')}` : '',
              data.points_cles?.length ? `\nPOINTS CLES:\n${data.points_cles.map((p,i) => `  ${i+1}. ${p}`).join('\n')}` : '',
              data.exemple ? `\nEXEMPLE:\n${data.exemple}` : '',
              data.astuce ? `\nASTUCE BAC:\n${data.astuce}` : '',
            ].filter(Boolean).join('\n');
            const el = document.createElement('a');
            el.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(lines);
            el.download = `fiche_${(data.titre || 'revision').replace(/\s+/g, '_')}.txt`;
            el.click();
          }}
          style={{ background: color, color: 'white', border: 'none', borderRadius: 7, padding: '6px 14px', fontSize: 12, cursor: 'pointer' }}
        >
          Telecharger la fiche
        </button>
      </div>
    </div>
  );
}

function formatText(text) {
  if (!text) return null;
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return (
      <div key={i} style={{ marginBottom: 3 }}>
        {parts.map((p, j) => {
          if (p.startsWith('`') && p.endsWith('`')) return <code key={j} style={{ background: 'rgba(79,70,229,0.15)', padding: '1px 5px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12 }}>{p.slice(1,-1)}</code>;
          if (p.startsWith('**') && p.endsWith('**')) return <strong key={j}>{p.slice(2,-2)}</strong>;
          return p;
        })}
      </div>
    );
  });
}

export default function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant', type: 'text',
      content: "Bonjour ! Je suis BacIA, ton assistant IA pour le bac mauritanien. Je peux :\n\n**Repondre a tes questions** sur Maths, Physique et Sc. Naturelles\n**Creer des mind maps** (ex: \"Mind map sur la derivation\")\n**Generer des fiches de revision** (ex: \"Fiche sur les suites\")\n\nPar quoi commençons-nous ?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [matiere, setMatiere] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg = { role: 'user', type: 'text', content: msg };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      const historique = newMessages.slice(-8).map(m => ({
        role: m.role,
        message: m.content,
      }));

      const res = await axios.post('/api/ai/chat', { message: msg, matiere, historique });
      const { type, message: aiMsg, mindmap, fiche } = res.data;

      setMessages(m => [...m, {
        role: 'assistant',
        type: type || 'text',
        content: aiMsg,
        mindmap,
        fiche,
      }]);
    } catch {
      setMessages(m => [...m, {
        role: 'assistant', type: 'text',
        content: 'Erreur de connexion. Verifie que le backend tourne sur le port 5000.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    axios.delete('/api/ai/history').catch(() => {});
    setMessages([{ role: 'assistant', type: 'text', content: 'Conversation effacee. Comment puis-je t\'aider ?' }]);
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Assistant IA — BacIA</div>
          <div className="page-sub">Questions • Mind Maps • Fiches de revision</div>
        </div>
        <div className="topbar-right">
          <select value={matiere} onChange={e => setMatiere(e.target.value)}
            style={{ padding: '6px 10px', border: '0.5px solid var(--gray-200)', borderRadius: 8, fontSize: 12, background: 'white', cursor: 'pointer' }}>
            <option value="">Toutes matieres</option>
            <option value="Maths">Maths</option>
            <option value="Physique">Physique</option>
            <option value="Sciences Naturelles">Sciences Naturelles</option>
          </select>
          <button className="btn btn-ghost btn-sm" onClick={clear}>Nouvelle conv.</button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 56px)', background: 'white' }}>
        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.role === 'assistant' ? 'chat-msg-ai' : 'chat-msg-user'}`}
              style={{ maxWidth: m.type !== 'text' ? '95%' : '78%' }}>
              <div className={`chat-label ${m.role === 'user' ? 'chat-label-right' : ''}`}>
                {m.role === 'assistant' ? '🤖 BacIA' : '👤 Toi'}
              </div>
              <div className={`chat-bubble ${m.role === 'assistant' ? 'bubble-ai' : 'bubble-user'}`}>
                {formatText(m.content)}
              </div>
              {m.type === 'mindmap' && m.mindmap && <MindMap data={m.mindmap} />}
              {m.type === 'fiche' && m.fiche && <FicheRevision data={m.fiche} />}
            </div>
          ))}

          {loading && (
            <div className="chat-msg chat-msg-ai">
              <div className="chat-label">🤖 BacIA</div>
              <div className="chat-bubble bubble-ai">
                <div className="typing-dots">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div style={{ padding: '0 20px 8px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {SUGGESTIONS.map((s, i) => (
              <button key={i} className="chat-chip" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="chat-input-row">
          <textarea
            className="chat-input"
            placeholder="Ex: Mind map sur la derivation | Fiche sur les suites | Explique la mitose..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            rows={1}
            style={{ resize: 'none', minHeight: 38, maxHeight: 120 }}
          />
          <button className="chat-send-btn" onClick={() => send()} disabled={loading || !input.trim()}>
            <svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </>
  );
}
