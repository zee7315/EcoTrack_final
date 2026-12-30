import { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendMessage } from '../services/api';

export const Home = () => <>
  <section className="hero" style={{ backgroundImage: 'linear-gradient(90deg,#0b2a1ee6,#0b2a1e66),url(/images/forest-bg.jpg)' }}><div className="wrap">
    <h1>Small projects, visible change.</h1>
    <p>Log your sustainability projects, follow their progress and estimate your carbon footprint.</p>
    <Link className="btn" to="/projects">Start a project</Link> <Link className="btn alt" to="/calculator">Estimate my footprint</Link>
  </div></section>
  <section className="wrap">
    <h2>How it works</h2>
    <ol className="grid">
      <li><h3>Measure</h3><p>Use the calculator to see which habit weighs most.</p></li>
      <li><h3>Plan</h3><p>Turn that habit into a project with a clear description.</p></li>
      <li><h3>Follow through</h3><p>Move it from Planning to Completed as you go.</p></li>
    </ol>
  </section>
</>;

// Rough planning factors, kg CO2e per unit
const FIELDS = [
  ['car', 'Car travel per week (km)', 0.17 * 52],
  ['power', 'Electricity per month (kWh)', 0.7 * 12],
  ['meat', 'Meals with meat per week', 2 * 52],
  ['flights', 'Flight hours per year', 90]
];

export function Calculator() {
  const [v, setV] = useState({});
  const rows = FIELDS.map(([key, label, factor]) => ({ key, label, kg: (Number(v[key]) || 0) * factor }));
  const total = rows.reduce((sum, r) => sum + r.kg, 0);
  return (
    <div className="wrap narrow">
      <h1>Carbon footprint estimate</h1>
      <div className="panel">{rows.map(r => <label key={r.key}>{r.label}<input type="number" min="0" value={v[r.key] || ''} onChange={e => setV({ ...v, [r.key]: e.target.value })} /></label>)}</div>
      <h2 aria-live="polite">{(total / 1000).toFixed(2)} tonnes CO₂e a year</h2>
      {rows.map(r => <label key={r.key}>{r.label}: {Math.round(r.kg)} kg<progress value={r.kg} max={total || 1} /></label>)}
      <p>This is a rough guide using simplified average factors, not an audit.</p>
    </div>
  );
}

const TIPS = [
  ['Getting around', 'Combine errands into one trip, walk or cycle short distances, and share rides or use public transport when you can.'],
  ['Home energy', 'Set air conditioning a little warmer, clean its filter, use a fan first and unplug chargers you are not using.'],
  ['Food', 'Plan meals before shopping, use leftovers and swap a few meat meals each week for vegetables or beans.'],
  ['Waste', 'Carry a refillable bottle and bag, repair before replacing and separate recyclables and food scraps.'],
  ['Water', 'Fix dripping taps, shorten showers and collect rainwater for plants. Cover containers to keep mosquitoes out.']
];

export const Learn = () => <div className="wrap narrow">
  <h1>Practical ways to cut your impact</h1>
  {TIPS.map(([t, d]) => <details key={t}><summary>{t}</summary><p>{d}</p></details>)}
</div>;

export const About = () => <div className="wrap narrow">
  <h1>About EcoTrack</h1>
  <p>EcoTrack is a place to record environmental projects, from a home compost bin to a neighborhood clean-up, and see them through.</p>
  <p>It runs on your own computer, and your projects are stored in your own MongoDB database.</p>
</div>;

export function Contact() {
  const empty = { name: '', email: '', message: '' };
  const [data, setData] = useState(empty);
  const [note, setNote] = useState('');
  const set = e => setData({ ...data, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    try { await sendMessage(data); setData(empty); setNote('Message saved.'); }
    catch { setNote('Message not sent. Check your email address and that the backend is running.'); }
  };
  return (
    <div className="wrap narrow">
      <h1>Contact us</h1>
      <form className="panel" onSubmit={submit}>
        <label>Name<input name="name" value={data.name} onChange={set} required maxLength="80" /></label>
        <label>Email<input type="email" name="email" value={data.email} onChange={set} required /></label>
        <label>Message<textarea name="message" rows="5" value={data.message} onChange={set} required maxLength="2000" /></label>
        <button>Send message</button>
        <p role="status">{note}</p>
      </form>
    </div>
  );
}
