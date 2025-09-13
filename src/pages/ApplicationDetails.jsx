import { useParams, useNavigate } from 'react-router-dom';
import { useApplications } from '../context/ApplicationsContext';

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications } = useApplications();
  const app = applications.find(a => a.id === Number(id));

  if (!app) {
    return (
      <div style={containerStyle}>
        <h2 style={{ color: '#c00' }}>Application not found</h2>
        <p>Please check the link or return to the console.</p>
        <button onClick={() => navigate('/')} style={backButtonStyle}>
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Application Details</h1>

        <Detail label="Name" value={app.name} />
        <Detail label="Status" value={app.status} />
        <Detail label="Submitted At" value={app.submittedAt} />

        <div style={sectionStyle}>
          <strong>File:</strong>
          {app.file ? (
            <div style={{ marginTop: '0.5rem' }}>
              <p>{app.file}</p>
              <a
                href={`/${app.file}`}
                download
                style={downloadButtonStyle}
              >
                ⬇️ Download File
              </a>
            </div>
          ) : (
            <span style={{ color: '#999' }}>No file uploaded</span>
          )}
        </div>

        <div style={sectionStyle}>
          <strong>Comments:</strong>
          {app.comments.length > 0 ? (
            <ul style={{ marginTop: '0.5rem' }}>
              {app.comments.map((c, i) => (
                <li key={i} style={{ marginBottom: '0.3rem' }}>{c}</li>
              ))}
            </ul>
          ) : (
            <p style={{ color: '#999' }}>No comments provided</p>
          )}
        </div>

        <button onClick={() => navigate('/')} style={backButtonStyle}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div style={sectionStyle}>
      <strong>{label}:</strong> <span>{value}</span>
    </div>
  );
}

const containerStyle = {
  padding: '2rem',
  display: 'flex',
  justifyContent: 'center'
};

const cardStyle = {
  background: '#fff',
  padding: '2rem',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '600px',
  width: '100%'
};

const titleStyle = {
  fontSize: '1.8rem',
  marginBottom: '1.5rem',
  color: '#333'
};

const sectionStyle = {
  marginBottom: '1rem',
  fontSize: '1rem',
  color: '#444'
};

const downloadButtonStyle = {
  display: 'inline-block',
  marginTop: '0.5rem',
  padding: '0.4rem 0.8rem',
  backgroundColor: '#0073e6',
  color: 'white',
  textDecoration: 'none',
  borderRadius: '6px',
  fontSize: '0.95rem'
};

const backButtonStyle = {
  marginTop: '2rem',
  padding: '0.5rem 1rem',
  backgroundColor: '#555',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  fontSize: '1rem',
  cursor: 'pointer'
};
