import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApplications } from '../context/ApplicationsContext';

export default function AddApplication() {
  const [name, setName] = useState('');
  const [file, setFile] = useState(null);
  const [comments, setComments] = useState('');
  const { addApplication } = useApplications();
  const navigate = useNavigate();

  // Auto-generate today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newApp = {
      id: Date.now(),
      name,
      status: 'Pending',
      submittedAt: today,
      file: file ? file.name : '',
      comments: comments.split('\n').filter(c => c.trim() !== '')
    };
    addApplication(newApp);
    navigate('/');
  };

  return (
    <div style={{
      padding: '2rem',
      maxWidth: '600px',
      margin: 'auto',
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>Add Application</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            required
            onChange={e => setName(e.target.value)}
            style={inputStyle}
          />
        </label>

        <label>
          Submission Date:
          <input
            type="text"
            value={today}
            readOnly
            style={{ ...inputStyle, backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
          />
        </label>

        <label>
          Upload File:
          <input
            type="file"
            onChange={e => setFile(e.target.files[0])}
            style={{ ...inputStyle, padding: '0.4rem' }}
          />
        </label>

        <label>
          Comments:
          <textarea
            rows={4}
            placeholder="One comment per line"
            value={comments}
            onChange={e => setComments(e.target.value)}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </label>

        <button type="submit" style={buttonStyle}>
          Submit Application
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.6rem',
  marginTop: '0.3rem',
  borderRadius: '6px',
  border: '1px solid #ccc',
  fontSize: '1rem'
};

const buttonStyle = {
  padding: '0.6rem',
  backgroundColor: '#0073e6',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  fontSize: '1rem',
  cursor: 'pointer'
};
