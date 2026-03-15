import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Quiz() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [filter, setFilter] = useState('Tout');
  const [loading, setLoading] = useState(true);
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    loadQuiz();
  }, [filter]);

  useEffect(() => {
    let interval;
    if (timerActive && !feedback) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, feedback]);

  const loadQuiz = () => {
    setLoading(true);
    const q = filter !== 'Tout' ? `?matiere=${encodeURIComponent(filter)}&limit=10` : '?limit=10';
    axios.get(`/api/quiz${q}`)
      .then(r => {
        setQuestions(r.data.quiz || []);
        setCurrent(0); setSelected(null); setFeedback(null); setScore(0); setFinished(false); setTimer(0);
        setTimerActive(true);
      })
      .catch(() => setQuestions([]))
      .finally(() => setLoading(false));
  };

  const answer = async (letter) => {
    if (feedback) return;
    setSelected(letter);
    const q = questions[current];
    try {
      const res = await axios.post('/api/quiz/answer', { quizId: q.id, reponseChoisie: letter, tempsSecondes: timer });
      setFeedback(res.data);
      if (res.data.correct) setScore(s => s + 1);
      setTimerActive(false);
    } catch {}
  };

  const next = () => {
    if (current + 1 >= questions.length) { setFinished(true); return; }
    setCurrent(c => c + 1); setSelected(null); setFeedback(null); setTimer(0); setTimerActive(true);
  };

  const formatTime = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  const q = questions[current];

  if (loading) return (
    <>
      <div className="topbar"><div className="topbar-left"><div className="page-title">Quiz interactif</div></div></div>
      <div className="loading-page" style={{ height: 400 }}><div className="loading-spinner"></div></div>
    </>
  );

  if (finished) return (
    <>
      <div className="topbar"><div className="topbar-left"><div className="page-title">Quiz termine</div></div></div>
      <div className="page-content">
        <div style={{ maxWidth: 500, margin: '40px auto', textAlign: 'center' }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>{score >= questions.length * 0.7 ? '🎉' : score >= questions.length * 0.5 ? '👍' : '💪'}</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>{score} / {questions.length}</div>
          <div style={{ fontSize: 16, color: 'var(--gray-600)', marginBottom: 24 }}>{score >= questions.length * 0.7 ? 'Excellent travail !' : score >= questions.length * 0.5 ? 'Bien, continue tes efforts !' : 'Revois ces chapitres avec l\'assistant IA'}</div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={loadQuiz}>Recommencer</button>
            <button className="btn btn-ghost" onClick={() => navigate('/assistant')}>Demander a l'IA</button>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Quiz interactif</div>
          <div className="page-sub">Question {current + 1} / {questions.length}</div>
        </div>
        <div className="topbar-right">
          <div style={{ display: 'flex', gap: 4 }}>
            {questions.map((_, i) => (
              <div key={i} style={{ width: 28, height: 5, borderRadius: 99, background: i < current ? 'var(--green)' : i === current ? 'var(--indigo)' : 'var(--gray-200)' }}></div>
            ))}
          </div>
          <span className="badge badge-orange" style={{ fontSize: 12 }}>⏱ {formatTime(timer)}</span>
        </div>
      </div>

      <div className="page-content">
        <div className="filter-row" style={{ marginBottom: 16 }}>
          {['Tout', 'Maths', 'Physique', 'Sciences Naturelles'].map(f => (
            <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        {!q ? (
          <div className="empty-state"><div className="empty-state-icon">❓</div><div className="empty-state-text">Aucune question disponible</div><div className="empty-state-sub">Lancez le seed de la base de donnees</div></div>
        ) : (
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <div className="card" style={{ marginBottom: 12 }}>
                <div className="card-body">
                  <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--indigo)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
                    Question {current + 1} • {q.matiere} • {q.difficulte}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--gray-800)', lineHeight: 1.6, marginBottom: 18 }}>{q.question}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {['A', 'B', 'C', 'D'].filter(l => q[`option${l}`]).map(letter => (
                      <button key={letter}
                        className={`quiz-option ${selected && feedback ? (letter === feedback.reponseCorrecte ? 'correct' : letter === selected ? 'wrong' : '') : ''}`}
                        onClick={() => answer(letter)}
                        disabled={!!feedback}
                      >
                        <div className="opt-letter">{letter}</div>
                        {q[`option${letter}`]}
                      </button>
                    ))}
                  </div>

                  {feedback && (
                    <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 9, background: feedback.correct ? 'var(--green-light)' : 'var(--red-light)', borderLeft: `3px solid ${feedback.correct ? 'var(--green)' : 'var(--red)'}`, fontSize: 13, lineHeight: 1.6 }}>
                      <div style={{ fontWeight: 600, color: feedback.correct ? 'var(--green)' : 'var(--red)', marginBottom: 4 }}>
                        {feedback.correct ? '✓ Bonne reponse ! +10 pts' : `✗ Mauvaise reponse. La reponse correcte est ${feedback.reponseCorrecte}`}
                      </div>
                      <div style={{ color: 'var(--gray-600)' }}>{feedback.explication}</div>
                    </div>
                  )}
                </div>
              </div>

              {feedback && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => navigate('/assistant')}>Demander a l'IA</button>
                  <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={next}>
                    {current + 1 >= questions.length ? 'Voir les resultats' : 'Question suivante →'}
                  </button>
                </div>
              )}
            </div>

            <div>
              <div className="card" style={{ marginBottom: 10 }}>
                <div className="card-header"><div className="card-title">Score en cours</div></div>
                <div className="card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 12 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--green)' }}>{score}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>Correctes</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--gray-400)' }}>{questions.length - score - (current < questions.length ? questions.length - current - 1 : 0)}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>Restantes</div>
                    </div>
                  </div>
                  <div className="progress-bg"><div className="progress-fill" style={{ width: `${((current + (feedback ? 1 : 0)) / questions.length) * 100}%`, background: 'var(--indigo)' }}></div></div>
                </div>
              </div>
              <div className="card">
                <div className="card-header"><div className="card-title">Besoin d'aide ?</div></div>
                <div className="card-body">
                  <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 10 }}>L'assistant IA peut expliquer n'importe quel concept du bac.</p>
                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => navigate('/assistant')}>🤖 Demander a l'IA</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
