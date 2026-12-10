const navigation = [
  { name: 'Dashboard', icon: '⌂' },
  { name: 'AI Summary', icon: '▤' },
  { name: 'Ask AI', icon: '✧' },
  { name: 'Generate Quiz', icon: '▦' },
  { name: 'My Documents', icon: '▣' },
  { name: 'Quiz History', icon: '◷' }
];

function Sidebar({ activePage, setActivePage, user, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">E</div>
        <div>
          <h2>EduMind AI</h2>
          <span>LEARN SMARTER</span>
        </div>
      </div>

      <div className="sidebar-label">MENU</div>

      <nav className="sidebar-nav">
        {navigation.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${activePage === item.name ? 'active' : ''
              }`}
            onClick={() => setActivePage(item.name)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="user-avatar">
          {(user?.name || 'U').charAt(0).toUpperCase()}
        </div>

        <div className="user-details">
          <strong>{user?.name || 'Student'}</strong>
          <span>{user?.role === 'admin' ? 'Administrator' : 'Student'}</span>
        </div>

        <button className="logout-button" onClick={onLogout} title="Logout">
          ↪
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;