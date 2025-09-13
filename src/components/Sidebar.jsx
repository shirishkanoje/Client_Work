export default function Sidebar() {
  return (
    <aside style={{ background: '#003366', color: 'white', padding: '1rem', height: '100vh', width: '200px' }}>
      <h2>Example App</h2>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ color: '#00bfff', fontWeight: 'bold' }}>Dashboard</li>
          <li>Section 1<ul><li>Items</li></ul></li>
          <li>Section 2<ul><li>Item 1</li></ul></li>
        </ul>
      </nav>
    </aside>
  );
}
