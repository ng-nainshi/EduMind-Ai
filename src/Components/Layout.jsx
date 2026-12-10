
import Sidebar from './Sidebar';
import Header from './Header';

function Layout({ activePage, setActivePage, user, onLogout, children }) {
  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        onLogout={onLogout}
      />

      <main className="main-content">
        <Header activePage={activePage} user={user} />
        <section className="page-content">
          {children}
        </section>
      </main>
    </div>
  );
}

export default Layout;
