export default function StatusBadge({ status }) {
  const colorMap = {
    Approved: 'green',
    Rejected: 'red',
    Pending: 'blue',
  };

  return (
    <span
      style={{
        backgroundColor: colorMap[status] || 'gray',
        color: 'white',
        padding: '0.3rem 0.6rem',
        borderRadius: '6px',
        fontSize: '0.8rem',
        display: 'inline-block',
        minWidth: '80px',
        textAlign: 'center',
      }}
    >
      {status}
    </span>
  );
}
