
import StatCard from '../Components/StatCard';

function Dashboard({ user, setActivePage, stats = {} }) {
  const cards = [
    {
      icon: '📄',
      title: 'My Documents',
      value: stats.documents ?? 0,
      subtitle: 'Uploaded study materials'
    },
    {
      icon: '📝',
      title: 'AI Summaries',
      value: stats.summaries ?? 0,
      subtitle: 'Documents summarized'
    },
    {
      icon: '🧠',
      title: 'Quizzes Completed',
      value: stats.quizzes ?? 0,
      subtitle: 'Practice and improve'
    },
    {
      icon: '⭐',
      title: 'Average Score',
      value: `${stats.averageScore ?? 0}%`,
      subtitle: 'Your quiz performance'
    }
  ];

  const actions = [
    {
      icon: '📝',
      title: 'Create AI Summary',
      description: 'Get quick summaries from your PDF',
      page: 'AI Summary'
    },
    {
      icon: '🤖',
      title: 'Ask AI Assistant',
      description: 'Ask questions and learn faster',
      page: 'Ask AI'
    },
    {
      icon: '📚',
      title: 'Generate Quiz',
      description: 'Test your knowledge with MCQs',
      page: 'Generate Quiz'
    },
    {
      icon: '📁',
      title: 'My Documents',
      description: 'Manage your study materials',
      page: 'My Documents'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-welcome">
        <div>
          <span className="welcome-tag">YOUR LEARNING SPACE</span>
          <h2>Hello, {user?.name || 'Student'}! 👋</h2>
          <p>Ready to make today a productive learning day?</p>
        </div>
        <div className="welcome-decoration">✦</div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Overview</h2>
          <p>Track your learning progress</p>
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="section-heading quick-heading">
        <div>
          <h2>Quick Actions</h2>
          <p>Choose what you want to work on today</p>
        </div>
      </div>

      <div className="quick-actions-grid">
        {actions.map((action) => (
          <button
            className="quick-action-card"
            key={action.page}
            onClick={() => setActivePage(action.page)}
          >
            <span className="quick-action-icon">{action.icon}</span>
            <span className="quick-action-title">{action.title}</span>
            <span className="quick-action-description">
              {action.description}
            </span>
            <span className="quick-action-link">Open →</span>
          </button>
        ))}
      </div>

      <div className="dashboard-tip">
        <span>💡</span>
        <div>
          <strong>Study Tip</strong>
          <p>Break your study sessions into small goals and take regular breaks.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
