import { useState } from 'react';

const ML_API_URL = (import.meta.env.VITE_ML_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

const emptyForm = { cgpa: '8.2', internships: '2', projects: '4', coding_score: '75' };

// FastAPI sends validation errors as { detail: [ { loc: ['body', 'cgpa'], msg: '...' } ] }
function readError(data) {
  if (Array.isArray(data.detail)) {
    return data.detail.map((d) => `${d.loc[d.loc.length - 1]}: ${d.msg}`).join(' | ');
  }
  return data.detail || 'Something went wrong';
}

export default function Predict() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    if (Object.values(form).some((v) => v === '')) {
      setError('Please fill every field');
      return;
    }
    setLoading(true);
    const slowTimer = setTimeout(() => setSlow(true), 4000);
    try {
      const res = await fetch(`${ML_API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cgpa: Number(form.cgpa),
          internships: Number(form.internships),
          projects: Number(form.projects),
          coding_score: Number(form.coding_score),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(readError(data));
      setResult(data);
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? `Could not reach the ML service at ${ML_API_URL}.` : err.message);
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      setLoading(false);
    }
  }

  const percent = result ? Math.round(result.placed_probability * 100) : 0;
  const fields = [['cgpa', 'CGPA (0 to 10)', '0.1'], ['internships', 'Internships (whole number)'], ['projects', 'Projects (whole number)'], ['coding_score', 'Coding score (0 to 100)']];

  return (
    <main className='wrap'>
     <div className='split'>
      <div className='split-intro'>
        <h1 className='title'>Placement predictor</h1>
        <p className='muted'>Demo only. The model is trained on made-up data. Never use a model like this to make real decisions about people.</p>
      </div>
      <div>
      <form className='form' onSubmit={handleSubmit}>
        {fields.map(([name, label, step]) => (
          <label key={name}>{label}<input type='number' step={step} name={name} value={form[name]} onChange={handleChange} /></label>
        ))}
        <button className='btn y' type='submit' disabled={loading}>{loading ? 'Predicting...' : 'Predict'}<span>→</span></button>
      </form>
      {loading && slow && <p className='muted'>Waking up the server (free hosting sleeps when idle). This can take up to a minute...</p>}
      {error && <p role='alert' className='error'>{error}</p>}
      {result && (
        <article className='result'>
          <h2>{percent}% chance: {result.label}</h2>
          <div className='bar'><i key={percent} style={{ '--w': `${percent}%` }} /></div>
          <p className='muted'>Answered by model {result.model_version}</p>
        </article>
      )}
      </div>
     </div>
    </main>
  );
}
