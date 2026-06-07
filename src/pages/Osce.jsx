import { useState } from 'react';
import { useAuth } from '../context/Auth.jsx';

const STATIONS = {
  'MRCP — PACES': ['Breathlessness history','Thyroid eye disease','Breaking bad news','Abdominal exam','Mixed valve disease','Acromegaly consult'],
  'MRCS — Part B (OSCE)': ['Anatomy — brachial plexus','Consent for chole','Examine neck lump','Surgical suturing','Inguinal hernia','Post-op sepsis'],
  'PLAB / UKMLA — 2': ['Chest pain history','Explain diabetes dx','Cranial nerve exam','Manage anaphylaxis','Post-op fever call','Discuss HRT risks'],
};
const FREE = 3;

export default function Osce() {
  const { user } = useAuth();
  const exams = Object.keys(STATIONS);
  const [exam, setExam] = useState(exams.includes(user?.exam) ? user.exam : exams[0]);
  const isPro = user?.pro_active;
  const stations = STATIONS[exam] || [];

  return (
    <div className="screen">
      <h1 className="h1">OSCE Practice</h1>
      <p className="sub" style={{ marginBottom:14 }}>Live, timed station practice with a partner — candidate & examiner roles.</p>
      <div className="chips" style={{ marginBottom:16 }}>
        {exams.map((e) => (
          <button key={e} className={`chip ${exam === e ? 'on' : ''}`} onClick={() => setExam(e)}
            style={exam === e ? { background:'rgba(167,139,250,.16)', borderColor:'var(--violet)', color:'var(--violet)' } : {}}>{e}</button>
        ))}
      </div>
      <h2 style={{ fontSize:18, fontWeight:600 }}>{exam} stations</h2>
      {!isPro && <p className="sub" style={{ fontSize:12, marginBottom:10 }}>{FREE} free · unlock the rest with Pro</p>}
      {stations.map((st, i) => {
        const locked = !isPro && i >= FREE;
        return (
          <div key={st} className="row" style={{ justifyContent:'space-between', opacity: locked ? .7 : 1 }}>
            <span style={{ color: locked ? 'var(--faint)' : 'var(--ink)', fontWeight:500 }}>{locked ? '🔒 ' : ''}{st}</span>
            {locked && <span className="pill" style={{ background:'var(--amber)', color:'#2a1c05', fontWeight:700 }}>PRO</span>}
          </div>
        );
      })}
      <p className="sub" style={{ fontSize:12, marginTop:16 }}>
        TODO: live video (Daily / LiveKit), mark-sheet flow, and Pro purchase verified server-side.
      </p>
    </div>
  );
}
