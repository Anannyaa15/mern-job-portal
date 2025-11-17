import React from 'react';
import { useForm } from 'react-hook-form';
import api, { setAccessToken } from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login({ onAuth }) {
  const { register, handleSubmit } = useForm();
  const nav = useNavigate();

  async function onSubmit(data) {
    try {
      const res = await api.post('/auth/login', data);
      const { accessToken, user } = res.data;
      setAccessToken(accessToken);
      onAuth?.(accessToken, user);
      nav('/jobs');
    } catch (err) {
      alert(err?.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="container section">
      <div className="card" style={{maxWidth:520, margin:'0 auto'}}>
        <h3>Sign in</h3>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="Email" {...register('email')} required />
          <input placeholder="Password" type="password" {...register('password')} required />
          <div style={{display:'flex',justifyContent:'flex-end'}}>
            <button className="btn btn-primary">Sign in</button>
          </div>
        </form>
      </div>
    </div>
  );
}
