import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Connections() {
  const [tab, setTab] = useState('connected');
  const [data, setData] = useState({ connected: [], pending: [], requests: [] });
  const [status, setStatus] = useState('loading');

  const load = () => {
    setStatus('loading');
    api.connections().then((d) => { setData(d); setStatus('ok'); }).catch(() => setStatus('error'));
  };
  useEffect(load, []);

  const respond = async (id, action) => { try { await api.respond(id, action); load(); } catch (e) {} };

  if (status === 'loading') return <div className="center">Loading…</div>;
  const list = data[tab] || [];

  return (
    <div className="screen">
      <h1 className="h1" style={{ marginBottom: 14 }}>Connections</h1>
      <div className="tabs">
        {['connected','pending','requests'].map((t) => (
          <button key={t} className={`tab ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}>
            {t[0].toUpperCase()+t.slice(1)} {data[t]?.length || 0}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="sub" style={{ textAlign:'center', marginTop:24 }}>Nothing here yet.</p>}
      {list.map((c) => {
        const name = tab === 'requests' ? c.requester_name : c.recipient_name;
        const exam = tab === 'requests' ? c.requester_exam : c.recipient_exam;
        return (
          <div key={c.id} className="row">
            <div className="grow">
              <div className="name">{name}</div>
              <div className="meta">{exam}</div>
            </div>
            {tab === 'requests' ? (
              <div style={{ display:'flex', gap:7 }}>
                <button className="btn-sm" onClick={() => respond(c.id, 'accept')}>Accept</button>
                <button className="btn-sm ghost" onClick={() => respond(c.id, 'decline')}>✕</button>
              </div>
            ) : (
              <span className={`pill ${tab === 'pending' ? 'pending' : 'conn'}`}>{tab === 'pending' ? 'PENDING' : 'CONNECTED'}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
