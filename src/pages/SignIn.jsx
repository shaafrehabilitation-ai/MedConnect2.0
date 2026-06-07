import { useState } from 'react';
import { useAuth } from '../context/Auth.jsx';

export default function SignIn() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async () => {
    setBusy(true); setErr('');
    try {
      if (mode === 'register') await register(name, email, password);
      else await login(email, password);
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  };

  return (
    <div className="screen" style={{ paddingTop: 60, textAlign: 'center' }}>
      <div className="logo">M+</div>
      <h1 className="h1">MedConnect</h1>
      <p className="sub" style={{ marginBottom: 28 }}>— Connect. Study. Succeed. —</p>

      {mode === 'register' && (
        <input className="input" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
      )}
      <input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

      {err && <p style={{ color: 'var(--rose)', fontSize: 13, marginBottom: 10 }}>{err}</p>}
      <button className="btn" onClick={submit} disabled={busy}>
        {busy ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Sign in'}
      </button>
      <button className="link" style={{ marginTop: 16 }} onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
        {mode === 'login' ? 'New here? Create an account' : 'Have an account? Sign in'}
      </button>
      <p className="sub" style={{ fontSize: 11, marginTop: 24 }}>
        Your clinical data stays private — never sold, never advertised against.
      </p>
    </div>
  );
}
