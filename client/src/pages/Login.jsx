import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api/api.js';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const { token, name } = await login(form);
      localStorage.setItem('sb_token', token);
      localStorage.setItem('sb_user', name);
      navigate('/');
    } catch (e2) {
      setErr(e2.response?.data?.message || e2.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: 460 }}>
      <h1 className="section-title" style={{ marginTop: 0 }}>Log in 💖</h1>

      <form className="form" onSubmit={submit}>
        {err && <div className="alert alert-error">{err}</div>}
        <div>
          <label>Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Logging in…' : 'LOG IN'}
        </button>
        <p className="center muted">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
