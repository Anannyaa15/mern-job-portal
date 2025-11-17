import React, { useState } from 'react';
import PropTypes from 'prop-types';
import api from '../services/api';

export default function ApplyModal({ jobId, onClose, onApplied, initialResumeUrl }) {
  const [file, setFile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  function handleFileChange(e) {
    setError(null);
    const f = e.target.files[0];
    if (!f) return setFile(null);
    const allowed = ['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(f.type) && !f.name.match(/\.(pdf|docx|doc)$/i)) {
      setError('Only PDF / DOC / DOCX allowed');
      return setFile(null);
    }
    if (f.size > 8*1024*1024) { setError('Max 8MB'); return setFile(null); }
    setFile(f);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!initialResumeUrl && !file) { setError('Please upload a resume'); return; }
    setSubmitting(true);
    try {
      const form = new FormData();
      if (file) form.append('resume', file);
      if (coverLetter) form.append('coverLetter', coverLetter);
      if (initialResumeUrl && !file) form.append('resumeUrl', initialResumeUrl);

      const res = await api.post(`/applications/jobs/${jobId}/apply`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (ev) => { if (ev.total) setProgress(Math.round((ev.loaded*100)/ev.total)); }
      });

      setSubmitting(false);
      setProgress(100);
      onApplied?.(res.data);
      alert('Applied successfully');
      onClose();
    } catch (err) {
      setSubmitting(false);
      setError(err?.response?.data?.message || err.message || 'Apply failed');
    }
  }

  return (
    <div style={{position:'fixed',inset:0,zIndex:9999,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(2,6,23,0.6)'}}>
      <div style={{width:'min(720px,95%)',background:'#071427',padding:18,borderRadius:12,border:'1px solid rgba(255,255,255,0.03)'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h3 style={{margin:0}}>Apply for this job</h3>
          <button onClick={onClose} style={{background:'transparent',border:'none',color:'#9fb3c6',cursor:'pointer'}}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{marginTop:12,display:'grid',gap:12}}>
          {error && <div style={{background:'rgba(255,40,40,0.06)',padding:10,borderRadius:8,color:'#ff9b9b'}}>{error}</div>}

          <div>
            <label style={{color:'#9fb3c6',display:'block',marginBottom:6,fontSize:13}}>Resume</label>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} disabled={submitting} />
            <div style={{fontSize:13,color:'#9fb3c6',marginTop:6}}>PDF/DOC/DOCX · max 8 MB</div>
          </div>

          <div>
            <label style={{color:'#9fb3c6',display:'block',marginBottom:6,fontSize:13}}>Cover letter (optional)</label>
            <textarea rows={5} value={coverLetter} onChange={e=>setCoverLetter(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,background:'rgba(255,255,255,0.02)',border:'1px solid rgba(255,255,255,0.03)',color:'#e6eef8'}} />
          </div>

          {submitting && <div>
            <div style={{height:8,background:'rgba(255,255,255,0.03)',borderRadius:8,overflow:'hidden'}}>
              <div style={{height:'100%',width:`${progress}%`,background:'linear-gradient(90deg,#06b6d4,#60a5fa)'}} />
            </div>
            <div style={{fontSize:13,color:'#9fb3c6',marginTop:6}}>{progress}%</div>
          </div>}

          <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
            <button type="button" onClick={onClose} disabled={submitting} className="btn btn-outline">Cancel</button>
            <button type="submit" disabled={submitting} className="btn btn-primary">{submitting ? 'Applying...' : 'Apply'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

ApplyModal.propTypes = {
  jobId: (p, k) => { if (!p[k]) return new Error('jobId is required'); },
  onClose: (p, k) => { if (!p[k]) return new Error('onClose is required'); }
};
