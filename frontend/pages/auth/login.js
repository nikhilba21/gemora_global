import { useState } from 'react';
import { useRouter } from 'next/router';
import api from '../../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@gemora.global');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/products');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <div className="container-default py-16 max-w-lg">
      <h1 className="text-3xl font-semibold mb-6">Login</h1>
      <form onSubmit={submit} className="bg-white border p-6 rounded-lg space-y-4">
        <input className="w-full border rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input className="w-full border rounded px-3 py-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button className="w-full bg-brand text-white py-2 rounded">Sign In</button>
        {error ? <p className="text-red-500 text-sm">{error}</p> : null}
      </form>
    </div>
  );
}
