function Header({ activePage, user }) {
  return (
    <header className="top-header">
      <div>
        <p className="header-greeting">Welcome back, {user?.name || 'Student'} 👋</p>
        <h1>{activePage}</h1>
      </div>

      <div className="header-right">
        <div className="header-date">
          <span>📅</span>
          {new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          })}
        </div>

        <div className="header-avatar">
          {(user?.name || 'U').charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}

export default Header;