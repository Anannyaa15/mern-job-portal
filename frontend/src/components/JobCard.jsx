import React from 'react';
import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-top">
        <div className="company-logo">{(job.company?.name || 'JB').slice(0,2)}</div>
        <div style={{flex:1}}>
          <h4 className="job-title">{job.title}</h4>
          <div className="job-meta">{job.company?.name} • {job.location}</div>
        </div>
      </div>

      <p className="job-desc">{job.description?.slice(0,160) || '—'}</p>

      <div className="job-footer">
        <div>
          {job.skills?.slice(0,4).map(s => <span key={s} className="tag">{s}</span>)}
        </div>
        <div>
          <Link className="btn btn-outline" to={`/jobs/${job._id}`}>View</Link>
        </div>
      </div>
    </article>
  );
}
