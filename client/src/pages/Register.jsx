import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/api.js';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const { token, name } = await register(form);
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
      <h1 className="section-title" style={{ marginTop: 0 }}>Create account 🌸</h1>

      <form className="form" onSubmit={submit}>
        {err && <div className="alert alert-error">{err}</div>}
        <div>
          <label>Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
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
          <label>Password (min 6 chars)</label>
          <input
            type="password"
            minLength={6}
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Creating…' : 'SIGN UP'}
        </button>
        <p className="center muted">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
