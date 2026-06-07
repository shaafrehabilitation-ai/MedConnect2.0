import { useAuth } from '../context/Auth.jsx';

export default function Profile() {
  const { user, logout } = useAuth();
  const Row = ({ k, v }) => (
    <div style={{ display:'flex', justifyContent:'space-between', padding:'13px 0', borderBottom:'1px solid var(--line)' }}>
      <span className="meta" style={{ fontSize:14 }}>{k}</span>
      <span style={{ fontWeight:500, fontSize:14 }}>{v || '—'}</span>
    </div>
  );
  return (
    <div className="screen">
      <h1 className="h1" style={{ textAlign:'center', fontSize:22, marginTop:10 }}>{user?.name}</h1>
      <p className="sub" style={{ textAlign:'center', marginBottom:16 }}>{user?.country}</p>
      <div className="card">
        <Row k="Exam" v={user?.exam} />
        <Row k="Attempt" v={user?.attempt} />
        <Row k="Timezone" v={user?.timezone} />
        <Row k="Question bank" v={user?.question_bank} />
        <Row k="Study time" v={user?.study_time} />
      </div>
      <button className="btn ghost" style={{ marginTop:6, color:'var(--rose)', borderColor:'rgba(251,113,133,.3)' }} onClick={logout}>
        Log out
      </button>
    </div>
  );
}
