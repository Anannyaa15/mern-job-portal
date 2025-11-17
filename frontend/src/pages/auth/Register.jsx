import React from 'react';
import { useForm } from 'react-hook-form';
import api, { setAccessToken } from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register({ onAuth }) {
  const { register, handleSubmit } = useForm();
  const nav = useNavigate();

  async function onSubmit(data) {
    try {
      const res = await api.post('/auth/register', data);
      const { accessToken, user } = res.data;
      setAccessToken(accessToken);
      onAuth?.(accessToken, user);
      nav('/jobs');
    } catch (err) {
      alert(err?.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <div className="container section">
      <div className="card" style={{maxWidth:520, margin:'0 auto'}}>
        <h3>Create account</h3>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="Full name" {...register('name')} required />
          <input placeholder="Email" {...register('email')} type="email" required />
          <input placeholder="Password" {...register('password')} type="password" required />
          <select {...register('role')} defaultValue="candidate">
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>
          <div style={{display:'flex',justifyContent:'flex-end'}}>
            <button className="btn btn-primary">Create account</button>
          </div>
        </form>
      </div>
    </div>
  );
}
