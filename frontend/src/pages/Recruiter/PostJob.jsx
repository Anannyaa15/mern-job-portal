import React from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function PostJob() {
  const { register, handleSubmit, watch, reset, formState } = useForm({
    defaultValues: {
      title:'', description:'', location:'', employmentType:'Full-time', seniority:'Mid', salaryRange:'', skills:'', perks:''
    }
  });
  const navigate = useNavigate();

  async function onSubmit(data) {
    try {
      const payload = {
        title: data.title,
        description: data.description,
        location: data.location,
        employmentType: data.employmentType,
        seniority: data.seniority,
        salaryRange: data.salaryRange,
        skills: data.skills ? data.skills.split(',').map(x=>x.trim()).filter(Boolean) : [],
        perks: data.perks ? data.perks.split(',').map(x=>x.trim()).filter(Boolean) : []
      };
      await api.post('/jobs', payload);
      alert('Job posted');
      navigate('/recruiter/dashboard');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to post job');
    }
  }

  const description = watch('description');

  return (
    <div className="container section">
      <div className="card" style={{maxWidth:900, margin:'0 auto'}}>
        <h3>Post a job</h3>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 260px',gap:12}}>
            <input placeholder="Job title" {...register('title')} required />
            <input placeholder="Location" {...register('location')} />
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
            <select {...register('employmentType')}>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>

            <select {...register('seniority')}>
              <option>Entry</option>
              <option>Mid</option>
              <option>Senior</option>
              <option>Lead</option>
            </select>
          </div>

          <textarea rows={6} placeholder="Detailed job description" {...register('description')} />

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
            <input placeholder="Salary range" {...register('salaryRange')} />
            <input placeholder="Skills (comma separated)" {...register('skills')} />
          </div>

          <input placeholder="Perks (comma separated)" {...register('perks')} />

          <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
            <button type="button" className="btn btn-outline" onClick={() => reset()}>Reset</button>
            <button className="btn btn-primary" disabled={formState.isSubmitting}>{formState.isSubmitting ? 'Posting...' : 'Post job'}</button>
          </div>
        </form>

        <div style={{marginTop:12}}>
          <div className="muted">Preview (first 180 chars)</div>
          <div className="card" style={{marginTop:8}}>{description ? description.slice(0,180) : <span className="muted">Description preview will appear here</span>}</div>
        </div>
      </div>
    </div>
  );
}
