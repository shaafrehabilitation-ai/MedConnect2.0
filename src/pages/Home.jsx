import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';

const CATALOG = [
  ['🇺🇸','United States',['USMLE Step 1','USMLE Step 2 CK','USMLE Step 3']],
  ['🇬🇧','United Kingdom',['MRCP Part 1','MRCP Part 2','MRCP PACES','MRCS Part A','MRCS Part B','MRCPCH','MRCGP','MRCPath','MRCEM','MRCOG','MRCPsych','PLAB / UKMLA']],
  ['🇵🇰','Pakistan',['FCPS Part 1','IMM','FCPS Part 2','MCPS']],
  ['🇦🇺','Australia',['AMC Part 1','AMC Part 2','RACP','RACS']],
  ['🇸🇦','Saudi Arabia',['SMLE','Saudi Board','SCFHS Prometric']],
];

export default function Home() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState('United States');
  const initials = (user?.name || 'Dr A').replace(/^Dr\.?\s+/i,'').trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join('');

  return (
    <div className="screen">
      <div className="card">
        <div style={{ display:'flex', alignItems:'center', gap:13 }}>
          <div style={{ width:50,height:50,borderRadius:15,background:'var(--teal-dim)',display:'grid',placeItems:'center',color:'#fff',fontWeight:600,fontSize:18 }}>{initials}</div>
          <div>
            <div style={{ fontSize:18, fontWeight:600 }}>Welcome back, {user?.name}</div>
            <div className="meta">{[user?.exam, user?.country].filter(Boolean).join(' · ') || 'Ready to match'}</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ borderColor:'var(--violet)', cursor:'pointer' }} onClick={() => nav('/osce')}>
        <div style={{ color:'var(--violet)', fontSize:11, fontWeight:700, letterSpacing:1 }}>NEW · OSCE PRACTICE</div>
        <div style={{ fontSize:17, fontWeight:600, marginTop:6 }}>Practice a live station with a partner</div>
        <div className="meta">Timed, structured clinical practice. Tap to open.</div>
      </div>

      <h2 style={{ fontSize:18, fontWeight:600, margin:'24px 0 12px' }}>Browse by country</h2>
      {CATALOG.map(([flag, country, exams]) => (
        <div key={country} className="card" style={{ padding:0, overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', gap:11, padding:14, cursor:'pointer' }} onClick={() => setOpen(open === country ? '' : country)}>
            <span style={{ fontSize:20 }}>{flag}</span>
            <span style={{ flex:1, fontWeight:600 }}>{country}</span>
            <span className="meta">{open === country ? '▲' : '▼'}</span>
          </div>
          {open === country && exams.map((ex) => (
            <div key={ex} style={{ padding:'12px 16px 12px 50px', borderTop:'1px solid var(--line)', color:'var(--muted)', fontSize:13.5, cursor:'pointer' }} onClick={() => nav('/partners')}>{ex}</div>
          ))}
        </div>
      ))}
    </div>
  );
}
