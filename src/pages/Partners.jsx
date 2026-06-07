import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Partners() {
  const [matches, setMatches] = useState([]);
  const [status, setStatus] = useState('loading');
  const [err, setErr] = useState('');

  const load = () => {
    setStatus('loading');
    api.matches().then((d) => { setMatches(d.matches || []); setStatus('ok'); })
      .catch((e) => { setErr(e.message); setStatus('error'); });
  };
  useEffect(load, []);

  const connect = async (id) => {
    setMatches((m) => m.filter((x) => x.user.id !== id));
    try { await api.sendRequest(id); } catch (e) {}
  };

  if (status === 'loading') return <div className="center">Loading…</div>;
  if (status === 'error') return <div className="center" style={{ flexDirection:'column' }}><p>{err}</p><button className="link" onClick={load}>Try again</button></div>;

  return (
    <div className="screen">
      <h1 className="h1">Find partners</h1>
      <p className="sub" style={{ marginBottom: 14 }}>Matched by exam, country & timezone.</p>
      {matches.length === 0 && <p className="sub" style={{ textAlign:'center', marginTop:30 }}>No matches yet. Invite colleagues to join!</p>}
      {matches.map((m) => (
        <div key={m.user.id} className="row">
          <div className="grow">
            <div className="name">{m.user.name}</div>
            <div className="meta">{m.user.exam} · {m.user.country} · {m.matchPercent}% match</div>
          </div>
          <button className="btn-sm" onClick={() => connect(m.user.id)}>Connect</button>
        </div>
      ))}
    </div>
  );
}
