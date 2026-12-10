import { useState, useEffect } from 'react';
import './App.css';
import LandingPage from './LandingPage';

const menu = [
  { name: 'Dashboard', icon: '🏠' },
  { name: 'AI Summary', icon: '📝' },
  { name: 'Ask AI', icon: '🤖' },
  { name: 'Generate Quiz', icon: '📚' },
  { name: 'My Documents', icon: '📂' },
  { name: 'Quiz History', icon: '📊' }
];

const quotes = [
  "The secret of getting ahead is getting started.",
  "Small progress every day adds up to big results.",
  "Your future is created by what you do today.",
  "Believe you can and you are halfway there.",
  "Dream big, start small, act now.",
  "Success comes from consistency, not perfection.",
  "Don't stop until you are proud.",
  "Every expert was once a beginner.",
  "Focus on progress, not perfection.",
  "One day or day one. You decide.",
  "Your only limit is your mind.",
  "Winners are not afraid of failure.",
  "Keep learning, keep growing, keep improving.",
  "You are capable of amazing things."
];

const API = 'http://localhost:5000';

// Keep dashboard data separate for every logged-in account.
const getUserStorageKey = (key, user) => {
  const userId = user?._id || user?.id || user?.email || 'guest';
  return `edumind_${userId}_${key}`;
};

const readUserStorage = (key, user, fallback) => {
  try {
    const saved = localStorage.getItem(getUserStorageKey(key, user));
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('edumindAuth'))?.user || null;
  } catch {
    return null;
  }
};
const formatSummary = (text = '') => {
  return text
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .trim();
};

const DOCUMENT_CATEGORIES = [
  'Notes & Study Material',
  'Assignments & Practicals',
  'Previous Year Papers',
  'Syllabus & Reference Books'
];

function AuthScreen({ onLogin, onBack }) {
  const [mode, setMode] = useState('student');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isRegister
      ? '/api/auth/register'
      : mode === 'admin'
        ? '/api/auth/admin/login'
        : '/api/auth/student/login';

    const body = isRegister
      ? { name, email, password }
      : { email, password };

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      if (!data.token || !data.user) {
        throw new Error('Invalid response from server');
      }
      await new Promise(resolve => setTimeout(resolve, 800));
      onLogin(data);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <button
          type="button"
          onClick={onBack}
          className="back-home-btn"
        >
          ← Back to Home
        </button>

        <div className="auth-brand">
          <div className="auth-logo">🎓</div>
          <h1>EduMind <span>AI</span></h1>
          <p>Smart Learning Platform</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'student' ? 'active' : ''}
            onClick={() => {
              setMode('student');
              setIsRegister(false);
              setError('');
            }}
          >
            Student
          </button>

          <button
            type="button"
            className={mode === 'admin' ? 'active' : ''}
            onClick={() => {
              setMode('admin');
              setIsRegister(false);
              setError('');
            }}
          >
            Admin
          </button>
        </div>

        <div className="auth-heading">
          <h2>
            {isRegister
              ? 'Create Your Account'
              : `${mode === 'admin' ? 'Admin' : 'Student'} Login`}
          </h2>

          <p>
            {isRegister
              ? 'Join EduMind AI and make learning smarter.'
              : 'Welcome back! Login to continue your learning.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">

          {isRegister && (
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>

            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                style={{
                  width: '100%',
                  padding: '14px 45px 14px 14px',
                  borderRadius: '10px',
                  border: '1px solid #dce2f0',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#7058e8',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {showPassword ? (
                  <svg width="21" height="21" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                    <path d="M9.9 5.2A10.5 10.5 0 0121 12" />
                    <path d="M6.2 6.2A10.5 10.5 0 013 12s3 7 9 7a9 9 0 004-.9" />
                  </svg>
                ) : (
                  <svg width="21" height="21" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="auth-error">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isRegister
                ? 'Create Account →'
                : 'Login →'}
          </button>
        </form>

        {mode === 'student' && (
          <div className="auth-switch">
            {isRegister
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError('');
              }}
            >
              {isRegister ? 'Login' : 'Register'}
            </button>
          </div>
        )}

        <div className="auth-footer">
          © 2026 EduMind AI. All rights reserved.
        </div>

      </div>
    </div>
  );
}

function App() {
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('edumindAuth')) || null;
    } catch {
      return null;
    }
  });

  const [showLanding, setShowLanding] = useState(
    () => !auth?.token || !auth?.user
  );

  const [activePage, setActivePage] = useState('Dashboard');
  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(
    () => localStorage.getItem('edumindEmailNotifications') !== 'false'
  );

  const [studyReminders, setStudyReminders] = useState(
    () => localStorage.getItem('edumindStudyReminders') !== 'false'
  );
  const [message, setMessage] = useState('');

  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const [pdfFile, setPdfFile] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfResult, setPdfResult] = useState('');
  const [pdfError, setPdfError] = useState('');
  const [fileName, setFileName] = useState('');

  const [summary, setSummary] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(false);

  const [documents, setDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [documentsError, setDocumentsError] = useState('');
  const [documentSearch, setDocumentSearch] = useState('');
  const [documentCategory, setDocumentCategory] = useState('All');
  const [documentSubject, setDocumentSubject] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showDocumentUpload, setShowDocumentUpload] = useState(false);
  const [documentFile, setDocumentFile] = useState(null);
  const [documentName, setDocumentName] = useState('');
  const [documentSubjectInput, setDocumentSubjectInput] = useState('');
  const [documentSemester, setDocumentSemester] = useState('');
  const [documentYear, setDocumentYear] = useState('');
  const [documentUploadCategory, setDocumentUploadCategory] = useState(DOCUMENT_CATEGORIES[0]);
  const [documentUploading, setDocumentUploading] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [previewDocument, setPreviewDocument] = useState(null);

  const [clock, setClock] = useState(new Date());
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [quoteIndex, setQuoteIndex] = useState(0);


  const [tasksByDate, setTasksByDate] = useState(() =>
    readUserStorage('DailyTasks', getSavedUser(), {})
  );

  const [newTask, setNewTask] = useState('');

  const selectedDateKey = [
    selectedDate.getFullYear(),
    String(selectedDate.getMonth() + 1).padStart(2, '0'),
    String(selectedDate.getDate()).padStart(2, '0')
  ].join('-');

  const studyTasks = tasksByDate[selectedDateKey] || [];

  const [stats, setStats] = useState(() =>
    readUserStorage('Stats', getSavedUser(), {
      documents: 0,
      summaries: 0,
      quizzes: 0
    })
  );

  const [recentActivity, setRecentActivity] = useState(() =>
    readUserStorage('Activity', getSavedUser(), [])
  );

  const [quizTopic, setQuizTopic] = useState('');
  const [questionCount, setQuestionCount] = useState(5);
  const [quizSource, setQuizSource] = useState('topic');
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState('');

  const [quizHistory, setQuizHistory] = useState(() =>
    readUserStorage('QuizHistory', getSavedUser(), [])
  );

  const authHeaders = () => ({
    Authorization: `Bearer ${auth?.token || ''}`
  });

  const handleLogin = (data) => {
    localStorage.setItem('edumindAuth', JSON.stringify(data));

    // Load this account's saved dashboard data. A first-time user gets zeros/empty lists.
    setTasksByDate(readUserStorage('DailyTasks', data.user, {}));
    setStats(readUserStorage('Stats', data.user, {
      documents: 0,
      summaries: 0,
      quizzes: 0
    }));
    setRecentActivity(readUserStorage('Activity', data.user, []));
    setQuizHistory(readUserStorage('QuizHistory', data.user, []));
    setDocuments([]);
    setDocumentsError('');
    setPdfResult('');
    setSummary('');
    setQuizQuestions([]);
    setSelectedAnswers({});
    setQuizSubmitted(false);

    setAuth(data);
    setShowLanding(false);
    setActivePage('Dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('edumindAuth');
    setAuth(null);
    setDocuments([]);
    setTasksByDate({});
    setStats({ documents: 0, summaries: 0, quizzes: 0 });
    setRecentActivity([]);
    setQuizHistory([]);
    setActivePage('Dashboard');
    setShowLanding(true);
  };

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!auth?.user) return;
    localStorage.setItem(
      getUserStorageKey('DailyTasks', auth.user),
      JSON.stringify(tasksByDate)
    );
  }, [tasksByDate, auth?.user]);

  useEffect(() => {
    if (!auth?.user) return;
    localStorage.setItem(
      getUserStorageKey('Stats', auth.user),
      JSON.stringify(stats)
    );
  }, [stats, auth?.user]);

  useEffect(() => {
    if (!auth?.user) return;
    localStorage.setItem(
      getUserStorageKey('Activity', auth.user),
      JSON.stringify(recentActivity)
    );
  }, [recentActivity, auth?.user]);

  useEffect(() => {
    if (!auth?.user) return;
    localStorage.setItem(
      getUserStorageKey('QuizHistory', auth.user),
      JSON.stringify(quizHistory)
    );
  }, [quizHistory, auth?.user]);

  useEffect(() => {
    if (activePage === 'My Documents' && auth?.token) {
      fetchDocuments();
    }
  }, [activePage, auth?.token]);

  const addActivity = (text) => {
    setRecentActivity((previous) => [
      { text, date: new Date().toLocaleString() },
      ...previous
    ].slice(0, 10));
  };

  const fetchDocuments = async () => {
    setDocumentsLoading(true);
    setDocumentsError('');

    try {
      const response = await fetch(`${API}/api/documents`, {
        headers: authHeaders()
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load documents');
      }

      setDocuments(data.documents || []);
    } catch (error) {
      setDocumentsError(error.message);
    } finally {
      setDocumentsLoading(false);
    }
  };

  const uploadDocument = async (event) => {
    event.preventDefault();

    if (!documentFile) {
      alert('Please select a PDF file.');
      return;
    }

    if (documentFile.type !== 'application/pdf') {
      alert('Only PDF files are allowed.');
      return;
    }

    const formData = new FormData();
    formData.append('document', documentFile);
    formData.append('name', documentName || documentFile.name);
    formData.append('category', documentUploadCategory);
    formData.append('subject', documentSubjectInput);
    formData.append('semester', documentSemester);
    formData.append('academicYear', documentYear);

    setDocumentUploading(true);

    try {
      const response = await fetch(`${API}/api/documents`, {
        method: 'POST',
        headers: authHeaders(),
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Upload failed');
      }

      setShowDocumentUpload(false);
      setDocumentFile(null);
      setDocumentName('');
      setDocumentSubjectInput('');
      setDocumentSemester('');
      setDocumentYear('');

      setStats((previous) => ({
        ...previous,
        documents: previous.documents + 1
      }));

      addActivity('Uploaded a new document');
      await fetchDocuments();
      alert('Document uploaded successfully!');
    } catch (error) {
      alert(error.message);
    } finally {
      setDocumentUploading(false);
    }
  };

  const deleteDocument = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/documents/${id}`, {
        method: 'DELETE',
        headers: authHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed');
      }

      setDocuments((previous) =>
        previous.filter((document) => document._id !== id)
      );

      if (previewDocument?._id === id) {
        setPreviewDocument(null);
      }

      addActivity('Deleted a document');
    } catch (error) {
      alert(error.message);
    }
  };

  const renameDocument = async (event) => {
    event.preventDefault();

    if (!editingDocument?.name?.trim()) {
      alert('Please enter a document name.');
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/documents/${editingDocument._id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            ...authHeaders()
          },
          body: JSON.stringify({
            name: editingDocument.name,
            subject: editingDocument.subject,
            semester: editingDocument.semester,
            academicYear: editingDocument.academicYear,
            category: editingDocument.category
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Update failed');
      }

      setEditingDocument(null);
      await fetchDocuments();
      addActivity('Updated document details');
    } catch (error) {
      alert(error.message);
    }
  };

  const openDocumentSummary = async (document) => {
    try {
      const response = await fetch(
        `${API}/api/documents/${document._id}/text`,
        { headers: authHeaders() }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to read PDF');
      }

      setPdfResult(data.text || '');
      setFileName(document.name);
      setSummary('');
      setActivePage('AI Summary');
    } catch (error) {
      alert(error.message);
    }
  };

  const openDocumentQuiz = async (document) => {
    try {
      const response = await fetch(
        `${API}/api/documents/${document._id}/text`,
        { headers: authHeaders() }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to read PDF');
      }

      setPdfResult(data.text || '');
      setFileName(document.name);
      setQuizSource('pdf');
      setQuizTopic('');
      setQuizQuestions([]);
      setQuizError('');
      setActivePage('Generate Quiz');
    } catch (error) {
      alert(error.message);
    }
  };

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasksByDate((previous) => ({
      ...previous,
      [selectedDateKey]: [
        ...(previous[selectedDateKey] || []),
        { text: newTask.trim(), completed: false }
      ]
    }));

    setNewTask('');
  };

  const toggleTask = (index) => {
    setTasksByDate((previous) => ({
      ...previous,
      [selectedDateKey]: previous[selectedDateKey].map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    }));
  };

  const deleteTask = (index) => {
    setTasksByDate((previous) => ({
      ...previous,
      [selectedDateKey]: previous[selectedDateKey].filter(
        (_, i) => i !== index
      )
    }));
  };

  const changeMonth = (amount) => {
    setCalendarMonth((previous) =>
      new Date(
        previous.getFullYear(),
        previous.getMonth() + amount,
        1
      )
    );
  };

  const addSummaryStat = () => {
    setStats((previous) => ({
      ...previous,
      summaries: previous.summaries + 1
    }));
  };

  const handlePdfUpload = async (event) => {
    event.preventDefault();

    if (!pdfFile) {
      setPdfError('Please select a PDF file.');
      return;
    }

    const formData = new FormData();
    formData.append('pdf', pdfFile);

    setPdfLoading(true);
    setPdfError('');
    setPdfResult('');
    setSummary('');

    try {
      const response = await fetch(`${API}/api/upload-pdf`, {
        method: 'POST',
        headers: authHeaders(),
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'PDF upload failed');
      }

      setPdfResult(data.text || data.extractedText || '');
      setFileName(pdfFile.name);
      addActivity(`Uploaded PDF: ${pdfFile.name}`);
    } catch (error) {
      setPdfError(error.message);
    } finally {
      setPdfLoading(false);
    }
  };

  const generateSummary = async () => {
    if (!pdfResult) {
      setPdfError('Please upload a PDF first.');
      return;
    }

    setSummaryLoading(true);
    setPdfError('');
    setSummary('');

    try {
      const response = await fetch(`${API}/api/summarize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders()
        },
        body: JSON.stringify({ text: pdfResult })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Summary generation failed');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let result = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        result += decoder.decode(value, { stream: true });
        setSummary(result);
      }

      addSummaryStat();
      addActivity('Generated an AI summary');
    } catch (error) {
      setPdfError(error.message);
    } finally {
      setSummaryLoading(false);
    }
  };

  const sendMessage = async (event) => {
    event.preventDefault();

    if (!prompt.trim() || loading) return;

    const userPrompt = prompt.trim();

    setPrompt('');
    setAnswer('');
    setLoading(true);

    try {
      const response = await fetch(`${API}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders()
        },
        body: JSON.stringify({
          prompt: userPrompt
        })
      });

      if (!response.ok) {
        let errorMessage = 'AI request failed';

        try {
          const data = await response.json();
          errorMessage = data.message || errorMessage;
        } catch { }

        throw new Error(errorMessage);
      }

      if (!response.body) {
        throw new Error('AI response stream is unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let result = '';

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        result += decoder.decode(value, { stream: true });
        setAnswer(result);
      }

      result += decoder.decode();

      if (result) setAnswer(result);

      addActivity('Used Ask AI assistant');

    } catch (error) {
      setAnswer(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const generateQuiz = async (event) => {
    event.preventDefault();

    setQuizLoading(true);
    setQuizError('');
    setQuizQuestions([]);
    setSelectedAnswers({});
    setQuizSubmitted(false);

    try {
      const response = await fetch(`${API}/api/generate-quiz`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders()
        },
        body: JSON.stringify({
          topic: quizSource === 'topic' ? quizTopic : '',
          numberOfQuestions: questionCount,
          text: quizSource === 'pdf' ? pdfResult : ''
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Quiz generation failed');
      }

      setQuizQuestions(data.questions || []);

      if (!data.questions?.length) {
        throw new Error('No questions were generated.');
      }
    } catch (error) {
      setQuizError(error.message);
    } finally {
      setQuizLoading(false);
    }
  };

  const submitQuiz = () => {
    if (quizSubmitted) return;

    const score = quizQuestions.reduce((total, question, index) => {
      return total + (
        Number(selectedAnswers[index]) === Number(question.correctAnswer)
          ? 1
          : 0
      );
    }, 0);

    const result = {
      topic: quizTopic || fileName || 'PDF Quiz',
      score,
      total: quizQuestions.length,
      date: new Date().toLocaleString()
    };

    setQuizHistory((previous) => [result, ...previous]);

    setStats((previous) => ({
      ...previous,
      quizzes: previous.quizzes + 1
    }));

    setQuizSubmitted(true);
    addActivity('Completed a quiz');
  };

  const filteredDocuments = documents.filter((document) => {
    const matchesSearch = [
      document.name,
      document.subject,
      document.category,
      document.academicYear
    ].join(' ').toLowerCase().includes(documentSearch.toLowerCase());

    const matchesCategory =
      documentCategory === 'All' ||
      document.category === documentCategory;

    const matchesSubject =
      !documentSubject ||
      document.subject?.toLowerCase().includes(documentSubject.toLowerCase());

    const matchesSelectedCategory =
      !selectedCategory || document.category === selectedCategory;

    return matchesSearch && matchesCategory &&
      matchesSubject && matchesSelectedCategory;
  });

  if (!auth?.token || !auth?.user) {
    return showLanding ? (
      <LandingPage onLogin={() => setShowLanding(false)} />
    ) : (
      <AuthScreen
        onLogin={handleLogin}
        onBack={() => setShowLanding(true)}
      />
    );
  }

  const handleGlobalSearch = (event) => {
    if (event.key !== 'Enter') return;

    const search = globalSearch.trim().toLowerCase();
    const matchedPage = menu.find((item) =>
      item.name.toLowerCase().includes(search)
    );

    if (matchedPage) {
      setActivePage(matchedPage.name);
      setGlobalSearch('');
      setSelectedCategory('');
      setDocumentCategory('All');
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">🎓</span>
          <div>
            <h2>EduMind AI</h2>
            <small>Smart Learning Platform</small>
          </div>
        </div>

        <nav className="sidebar-menu">
          {menu.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => {
                setActivePage(item.name);
                setSelectedCategory('');
                setDocumentCategory('All');
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">
            {(auth.user.name || auth.user.email || 'U').charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{auth.user.name || 'User'}</strong>
            <small>
              {auth.user.role === 'admin' ? 'Administrator' : 'Student Account'}
            </small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-brand">
            <span className="topbar-brand-icon">🎓</span>
            <div>
              <h2>EduMind <span>AI</span></h2>
              <p>Smart Learning Platform</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="global-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search pages..."
                value={globalSearch}
                onChange={(event) => setGlobalSearch(event.target.value)}
                onKeyDown={handleGlobalSearch}
                aria-label="Search pages"
              />
              {globalSearch.trim() && (
                <div className="search-suggestions">
                  {menu.filter((item) =>
                    item.name.toLowerCase().includes(globalSearch.trim().toLowerCase())
                  ).slice(0, 5).map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => {
                        setActivePage(item.name);
                        setGlobalSearch('');
                        setSelectedCategory('');
                        setDocumentCategory('All');
                      }}
                    >
                      <span>{item.icon}</span> {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="topbar-popover-wrap">
              <button
                type="button"
                className={`icon-action ${showNotifications ? 'selected' : ''}`}
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
              >
                🔔
                {recentActivity.length > 0 && <i />}
              </button>

              {showNotifications && (
                <div className="topbar-popover notification-popover">
                  <div className="popover-heading">
                    <strong>Recent activity</strong>
                    <button onClick={() => setShowNotifications(false)}>✕</button>
                  </div>

                  {recentActivity.length ? (
                    recentActivity.slice(0, 5).map((activity, index) => (
                      <div className="notification-item" key={index}>
                        <span>🔔</span>
                        <div>
                          <p>{activity.text}</p>
                          <small>{activity.date}</small>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="popover-empty">
                      You're all caught up. No notifications yet.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="topbar-popover-wrap">
              <button
                type="button"
                className="profile-trigger"
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
              >
                <span className="profile-avatar topbar-avatar">
                  {(auth.user.name || auth.user.email || 'U').charAt(0).toUpperCase()}
                </span>

                <span className="profile-trigger-info">
                  <strong>{auth.user.name || 'User'}</strong>
                  <small>
                    {auth.user.role === 'admin' ? 'Administrator' : 'Student'}
                  </small>
                </span>

                <span className="profile-chevron">⌄</span>
              </button>

              {showProfileMenu && (
                <div className="topbar-popover profile-popover">
                  <div className="profile-popover-user">
                    <strong>{auth.user.name || 'User'}</strong>
                    <small>{auth.user.email}</small>
                  </div>

                  <button onClick={() => {
                    setActivePage('Profile');
                    setShowProfileMenu(false);
                  }}>
                    👤 My Profile
                  </button>

                  <button onClick={() => {
                    setActivePage('Settings');
                    setShowProfileMenu(false);
                  }}>
                    ⚙️ Settings
                  </button>

                  <button
                    className="logout-menu-item"
                    onClick={handleLogout}
                  >
                    ↪ Logout
                  </button>
                </div>
              )}
            </div>
          </div>

        </header>

        <div className="page-content">

          {/* DASHBOARD */}
          {activePage === 'Dashboard' && (
            <section>
              <div className="welcome-banner">
                <div>
                  <h1>Welcome to EduMind AI 👋</h1>
                  <p>Your personal AI-powered learning companion.</p>
                  <button onClick={() => setActivePage('My Documents')}>
                    Explore My Documents →
                  </button>
                </div>
                <div className="welcome-illustration">📚🤖</div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>📂</span>
                  <h3>{documents.length || stats.documents}</h3>
                  <p>Documents Uploaded</p>
                </div>

                <div className="stat-card">
                  <span>📝</span>
                  <h3>{stats.summaries}</h3>
                  <p>AI Summaries</p>
                </div>

                <div className="stat-card">
                  <span>📊</span>
                  <h3>{stats.quizzes}</h3>
                  <p>Quizzes Completed</p>
                </div>

                <div className="stat-card">
                  <span>🎯</span>
                  <h3>{studyTasks.filter((task) => task.completed).length}</h3>
                  <p>Tasks Completed Today</p>
                </div>
              </div>

              <h2 className="section-heading">Quick Access</h2>

              <div className="feature-grid">
                {[
                  ['📝', 'AI Summary', 'Summarize your PDF documents'],
                  ['🤖', 'Ask AI', 'Ask questions with Local AI'],
                  ['📚', 'Generate Quiz', 'Practice your CSE subjects'],
                  ['📂', 'My Documents', 'Organize your study material']
                ].map(([icon, name, description]) => (
                  <button
                    className="feature-card"
                    key={name}
                    onClick={() => setActivePage(name)}
                  >
                    <span>{icon}</span>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <strong>Open →</strong>
                  </button>
                ))}
              </div>

              <div className="dashboard-grid">
                <div className="panel">
                  <h2>📅 Study Planner</h2>

                  <div className="calendar-header">
                    <button onClick={() => changeMonth(-1)}>‹</button>
                    <strong>
                      {calendarMonth.toLocaleDateString('en-US', {
                        month: 'long',
                        year: 'numeric'
                      })}
                    </strong>
                    <button onClick={() => changeMonth(1)}>›</button>
                  </div>

                  <div className="calendar-grid">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <strong key={day}>{day}</strong>
                    ))}

                    {Array.from({
                      length: new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth(),
                        1
                      ).getDay()
                    }).map((_, index) => (
                      <span key={`empty-${index}`} />
                    ))}

                    {Array.from({
                      length: new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth() + 1,
                        0
                      ).getDate()
                    }).map((_, index) => {
                      const day = index + 1;
                      const date = new Date(
                        calendarMonth.getFullYear(),
                        calendarMonth.getMonth(),
                        day
                      );

                      const isSelected =
                        selectedDate.toDateString() === date.toDateString();

                      const isToday =
                        new Date().toDateString() === date.toDateString();

                      return (
                        <button
                          key={day}
                          className={`${isSelected ? 'selected-day' : ''} ${isToday ? 'today' : ''}`}
                          onClick={() => setSelectedDate(date)}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  <h3>
                    Tasks for {selectedDate.toLocaleDateString()}
                  </h3>

                  <div className="task-input">
                    <input
                      value={newTask}
                      onChange={(event) => setNewTask(event.target.value)}
                      placeholder="Add a study task..."
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') addTask();
                      }}
                    />
                    <button onClick={addTask}>+</button>
                  </div>

                  <div className="task-list">
                    {studyTasks.length === 0 ? (
                      <p>No tasks added for this date.</p>
                    ) : (
                      studyTasks.map((task, index) => (
                        <div className="task-row" key={index}>
                          <label>
                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={() => toggleTask(index)}
                            />
                            <span className={task.completed ? 'completed-task' : ''}>
                              {task.text}
                            </span>
                          </label>
                          <button onClick={() => deleteTask(index)}>✕</button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel">
                  <h2>✨ Daily Motivation</h2>

                  <div className="quote-box">
                    <span>“</span>
                    <p>{quotes[quoteIndex]}</p>
                    <button
                      onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}
                    >
                      New Quote →
                    </button>
                  </div>

                  <h3>Recent Activity</h3>

                  <div className="activity-list">
                    {recentActivity.length === 0 ? (
                      <p>No recent activity yet.</p>
                    ) : (
                      recentActivity.slice(0, 5).map((activity, index) => (
                        <div key={index} className="activity-item">
                          <span>🔹</span>
                          <div>
                            <p>{activity.text}</p>
                            <small>{activity.date}</small>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* AI SUMMARY */}
          {activePage === 'AI Summary' && (
            <section className="content-panel">
              <h1>📝 AI PDF Summary</h1>
              <p>Upload your PDF and get an AI-generated summary using Local AI.</p>

              <form onSubmit={handlePdfUpload} className="upload-box">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(event) => setPdfFile(event.target.files[0])}
                />
                <button type="submit" disabled={pdfLoading}>
                  {pdfLoading ? 'Uploading...' : 'Upload PDF'}
                </button>
              </form>

              {pdfError && <p className="error-message">{pdfError}</p>}

              {fileName && (
                <p>
                  Selected document: <strong>{fileName}</strong>
                </p>
              )}

              {pdfResult && (
                <div className="panel">
                  <h3>PDF Text Extracted Successfully</h3>
                  <button onClick={generateSummary} disabled={summaryLoading}>
                    {summaryLoading ? 'Generating Summary...' : 'Generate AI Summary'}
                  </button>

                  {summary && (
                    <div className="answer-box">
                      <h3>AI Summary</h3>
                      <p className="formatted-summary">
                        {formatSummary(summary)}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* ASK AI */}
          {activePage === 'Ask AI' && (
            <section className="content-panel">
              <h1>🤖 Ask EduMind AI</h1>
              <p>Ask anything and get answers from your local AI model.</p>

              <form onSubmit={sendMessage} className="chat-input">
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  placeholder="Ask your question..."
                  rows="3"
                />

                <button type="submit" disabled={loading}>
                  {loading ? 'Thinking...' : 'Send Message'}
                </button>
              </form>

              {answer && (
                <div className="answer-box">
                  <h3>AI Response</h3>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{answer}</p>
                </div>
              )}
            </section>
          )}

          {/* GENERATE QUIZ */}
          {activePage === 'Generate Quiz' && (
            <section className="content-panel">
              <h1>📚 Generate Quiz</h1>
              <p>Practice CSE subjects or generate a quiz from your PDF.</p>

              <form onSubmit={generateQuiz} className="quiz-form">
                <label>Quiz Source</label>
                <select
                  value={quizSource}
                  onChange={(event) => setQuizSource(event.target.value)}
                >
                  <option value="topic">Subject / Topic</option>
                  <option value="pdf" disabled={!pdfResult}>Uploaded PDF</option>
                </select>

                {quizSource === 'topic' ? (
                  <>
                    <label>Enter Subject or Topic</label>
                    <input
                      value={quizTopic}
                      onChange={(event) => setQuizTopic(event.target.value)}
                      placeholder="Example: DBMS, JavaScript, Operating System"
                      required
                    />
                  </>
                ) : (
                  <p>PDF: <strong>{fileName || 'No PDF selected'}</strong></p>
                )}

                <label>Number of Questions</label>
                <select
                  value={questionCount}
                  onChange={(event) => setQuestionCount(Number(event.target.value))}
                >
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                </select>

                <button type="submit" disabled={quizLoading}>
                  {quizLoading ? 'Generating...' : 'Generate Quiz'}
                </button>
              </form>

              {quizError && <p className="error-message">{quizError}</p>}

              {quizQuestions.length > 0 && (
                <div className="quiz-question-list">
                  {quizQuestions.map((question, index) => (
                    <div className="quiz-question" key={index}>
                      <h3>
                        Q{index + 1}. {question.question}
                      </h3>

                      <div className="quiz-options">
                        {question.options.map((option, optionIndex) => (
                          <label
                            key={optionIndex}
                            className={
                              quizSubmitted
                                ? optionIndex === Number(question.correctAnswer)
                                  ? 'correct-option'
                                  : Number(selectedAnswers[index]) === optionIndex
                                    ? 'wrong-option'
                                    : ''
                                : ''
                            }
                          >
                            <input
                              type="radio"
                              name={`question-${index}`}
                              value={optionIndex}
                              checked={selectedAnswers[index] === optionIndex}
                              disabled={quizSubmitted}
                              onChange={() =>
                                setSelectedAnswers((previous) => ({
                                  ...previous,
                                  [index]: optionIndex
                                }))
                              }
                            />
                            {option}
                          </label>
                        ))}
                      </div>

                      {quizSubmitted && (
                        <div className="explanation-box">
                          <strong>
                            Correct Answer: {
                              question.options[Number(question.correctAnswer)]
                            }
                          </strong>
                          <p>{question.explanation}</p>
                        </div>
                      )}
                    </div>
                  ))}

                  {!quizSubmitted ? (
                    <button
                      onClick={submitQuiz}
                      disabled={Object.keys(selectedAnswers).length !== quizQuestions.length}
                    >
                      Submit Quiz
                    </button>
                  ) : (
                    <div className="result-box">
                      <h2>
                        Your Score: {
                          quizQuestions.filter((question, index) =>
                            Number(selectedAnswers[index]) ===
                            Number(question.correctAnswer)
                          ).length
                        } / {quizQuestions.length}
                      </h2>

                      <button onClick={() => {
                        setQuizQuestions([]);
                        setQuizSubmitted(false);
                        setSelectedAnswers({});
                      }}>
                        Generate Another Quiz
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* MY DOCUMENTS */}
          {activePage === 'My Documents' && (
            <section className="documents-page">
              <div className="documents-heading">
                <div>
                  <h1>📂 My Documents</h1>
                  <p>Manage all your college notes, assignments and study material.</p>
                </div>
                <button onClick={() => setShowDocumentUpload(true)}>
                  + Upload PDF
                </button>
              </div>

              <div className="document-search">
                <input
                  value={documentSearch}
                  onChange={(event) => setDocumentSearch(event.target.value)}
                  placeholder="🔍 Search documents, subjects..."
                />

                <select
                  value={documentCategory}
                  onChange={(event) => setDocumentCategory(event.target.value)}
                >
                  <option value="All">All Categories</option>
                  {DOCUMENT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="document-category-grid">
                {DOCUMENT_CATEGORIES.map((category, index) => {
                  const icons = ['📘', '📋', '📄', '📚'];
                  const colors = ['blue', 'purple', 'orange', 'green'];
                  const count = documents.filter(
                    (document) => document.category === category
                  ).length;

                  return (
                    <button
                      key={category}
                      className={`document-category-card ${colors[index]}`}
                      onClick={() => {
                        setSelectedCategory(
                          selectedCategory === category ? '' : category
                        );
                        setDocumentCategory('All');
                      }}
                    >
                      <span>{icons[index]}</span>
                      <h3>{category}</h3>
                      <p>{count} documents</p>
                      <strong>
                        {selectedCategory === category
                          ? 'Selected ✓'
                          : 'View Documents →'}
                      </strong>
                    </button>
                  );
                })}
              </div>

              <div className="documents-list-panel">
                <div className="documents-list-heading">
                  <div>
                    <h2>{selectedCategory || 'All Documents'}</h2>
                    <p>{filteredDocuments.length} documents found</p>
                  </div>
                  <button onClick={fetchDocuments}>↻ Refresh</button>
                </div>

                {documentsLoading ? (
                  <p>Loading documents...</p>
                ) : documentsError ? (
                  <p className="error-message">{documentsError}</p>
                ) : filteredDocuments.length === 0 ? (
                  <div className="empty-documents">
                    <span>📂</span>
                    <h3>No documents found</h3>
                    <p>Upload your first PDF to organize your study material.</p>
                    <button onClick={() => setShowDocumentUpload(true)}>
                      Upload Your First PDF
                    </button>
                  </div>
                ) : (
                  <div className="document-list">
                    {filteredDocuments.map((document) => (
                      <div className="document-row" key={document._id}>
                        <div className="document-icon">📕</div>

                        <div className="document-info">
                          <h3>{document.name}</h3>
                          <p>
                            {document.category} • {document.subject || 'General'}
                          </p>
                          <small>
                            {document.semester || 'Semester not set'} •{' '}
                            {document.academicYear || 'Year not set'} •{' '}
                            {document.fileSize
                              ? `${(document.fileSize / 1024 / 1024).toFixed(2)} MB`
                              : 'PDF'}
                          </small>
                        </div>

                        <div className="document-actions">
                          <button onClick={() => setPreviewDocument(document)}>
                            Preview
                          </button>

                          <button onClick={() => openDocumentSummary(document)}>
                            AI Summary
                          </button>

                          <button onClick={() => openDocumentQuiz(document)}>
                            Quiz
                          </button>

                          <a
                            href={`${API}/api/documents/${document._id}/download`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Download
                          </a>

                          <button onClick={() => setEditingDocument({ ...document })}>
                            Rename
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => deleteDocument(document._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {showDocumentUpload && (
                <div className="modal-overlay">
                  <div className="modal-card">
                    <div className="modal-heading">
                      <h2>Upload Study Material</h2>
                      <button onClick={() => setShowDocumentUpload(false)}>✕</button>
                    </div>

                    <form onSubmit={uploadDocument}>
                      <label>Select PDF File *</label>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(event) => {
                          const file = event.target.files[0];
                          setDocumentFile(file || null);

                          if (file && !documentName) {
                            setDocumentName(file.name.replace(/\.pdf$/i, ''));
                          }
                        }}
                        required
                      />

                      <label>Document Name</label>
                      <input
                        value={documentName}
                        onChange={(event) => setDocumentName(event.target.value)}
                        placeholder="Enter document name"
                      />

                      <label>Category</label>
                      <select
                        value={documentUploadCategory}
                        onChange={(event) => setDocumentUploadCategory(event.target.value)}
                      >
                        {DOCUMENT_CATEGORIES.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>

                      <label>Subject</label>
                      <input
                        value={documentSubjectInput}
                        onChange={(event) => setDocumentSubjectInput(event.target.value)}
                        placeholder="Example: DBMS"
                      />

                      <label>Semester</label>
                      <select
                        value={documentSemester}
                        onChange={(event) => setDocumentSemester(event.target.value)}
                      >
                        <option value="">Select Semester</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                          <option key={semester} value={`Semester ${semester}`}>
                            Semester {semester}
                          </option>
                        ))}
                      </select>

                      <label>Academic Year</label>
                      <input
                        value={documentYear}
                        onChange={(event) => setDocumentYear(event.target.value)}
                        placeholder="Example: 2026-27"
                      />

                      <div className="modal-actions">
                        <button
                          type="button"
                          onClick={() => setShowDocumentUpload(false)}
                        >
                          Cancel
                        </button>

                        <button type="submit" disabled={documentUploading}>
                          {documentUploading ? 'Uploading...' : 'Upload Document'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {editingDocument && (
                <div className="modal-overlay">
                  <div className="modal-card">
                    <div className="modal-heading">
                      <h2>Edit Document Details</h2>
                      <button onClick={() => setEditingDocument(null)}>✕</button>
                    </div>

                    <form onSubmit={renameDocument}>
                      <label>Document Name</label>
                      <input
                        value={editingDocument.name || ''}
                        onChange={(event) =>
                          setEditingDocument({
                            ...editingDocument,
                            name: event.target.value
                          })
                        }
                      />

                      <label>Category</label>
                      <select
                        value={editingDocument.category || DOCUMENT_CATEGORIES[0]}
                        onChange={(event) =>
                          setEditingDocument({
                            ...editingDocument,
                            category: event.target.value
                          })
                        }
                      >
                        {DOCUMENT_CATEGORIES.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>

                      <label>Subject</label>
                      <input
                        value={editingDocument.subject || ''}
                        onChange={(event) =>
                          setEditingDocument({
                            ...editingDocument,
                            subject: event.target.value
                          })
                        }
                      />

                      <label>Semester</label>
                      <input
                        value={editingDocument.semester || ''}
                        onChange={(event) =>
                          setEditingDocument({
                            ...editingDocument,
                            semester: event.target.value
                          })
                        }
                      />

                      <label>Academic Year</label>
                      <input
                        value={editingDocument.academicYear || ''}
                        onChange={(event) =>
                          setEditingDocument({
                            ...editingDocument,
                            academicYear: event.target.value
                          })
                        }
                      />

                      <div className="modal-actions">
                        <button
                          type="button"
                          onClick={() => setEditingDocument(null)}
                        >
                          Cancel
                        </button>
                        <button type="submit">Save Changes</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {previewDocument && (
                <div className="modal-overlay preview-overlay">
                  <div className="preview-modal">
                    <div className="modal-heading">
                      <div>
                        <h2>{previewDocument.name}</h2>
                        <small>PDF Preview</small>
                      </div>
                      <button onClick={() => setPreviewDocument(null)}>✕</button>
                    </div>

                    <iframe
                      title="PDF Preview"
                      src={`${API}/api/documents/${previewDocument._id}/file`}
                    />
                  </div>
                </div>
              )}
            </section>
          )}

          {/* QUIZ HISTORY */}
          {activePage === 'Quiz History' && (
            <section className="content-panel">
              <h1>📊 Quiz History</h1>
              <p>Track your quiz performance and learning progress.</p>

              {quizHistory.length === 0 ? (
                <div className="empty-documents">
                  <span>📊</span>
                  <h3>No quiz history yet</h3>
                  <p>Complete a quiz to see your results here.</p>
                  <button onClick={() => setActivePage('Generate Quiz')}>
                    Generate Quiz
                  </button>
                </div>
              ) : (
                <div className="history-list">
                  {quizHistory.map((quiz, index) => (
                    <div className="history-row" key={index}>
                      <div>
                        <h3>{quiz.topic}</h3>
                        <small>{quiz.date}</small>
                      </div>

                      <strong>
                        {quiz.score}/{quiz.total}
                      </strong>

                      <span>
                        {Math.round((quiz.score / quiz.total) * 100)}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* MY PROFILE */}
          {activePage === 'Profile' && (
            <section className="content-panel profile-page">
              <div className="profile-page-heading">
                <span>👤</span>
                <div>
                  <h1>My Profile</h1>
                  <p>View your EduMind AI account information.</p>
                </div>
              </div>

              <div className="profile-details-card">
                <div className="large-profile-avatar">
                  {(auth.user.name || auth.user.email || 'U')
                    .charAt(0).toUpperCase()}
                </div>

                <h2>{auth.user.name || 'User'}</h2>
                <p>{auth.user.role === 'admin' ? 'Administrator' : 'Student'}</p>

                <div className="profile-info-grid">
                  <div>
                    <small>Full Name</small>
                    <strong>{auth.user.name || 'Not available'}</strong>
                  </div>

                  <div>
                    <small>Email Address</small>
                    <strong>{auth.user.email || 'Not available'}</strong>
                  </div>

                  <div>
                    <small>Account Type</small>
                    <strong>
                      {auth.user.role === 'admin' ? 'Admin Account' : 'Student Account'}
                    </strong>
                  </div>

                  <div>
                    <small>Platform</small>
                    <strong>EduMind AI</strong>
                  </div>
                </div>

                <button className="profile-logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </section>
          )}

          {/* SETTINGS */}
          {activePage === 'Settings' && (
            <section className="content-panel settings-page">
              <h1>⚙️ Settings</h1>
              <p>Manage your EduMind AI preferences.</p>

              <div className="settings-card">
                <h3>🔔 Notification Preferences</h3>

                <div className="setting-row">
                  <div>
                    <strong>Email Notifications</strong>
                    <small>Enable or disable email notification preference.</small>
                  </div>

                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(event) => {
                      const value = event.target.checked;
                      setEmailNotifications(value);
                      localStorage.setItem('edumindEmailNotifications', value);
                    }}
                  />
                </div>

                <div className="setting-row">
                  <div>
                    <strong>Study Reminders</strong>
                    <small>Enable or disable your study reminder preference.</small>
                  </div>

                  <input
                    type="checkbox"
                    checked={studyReminders}
                    onChange={(event) => {
                      const value = event.target.checked;
                      setStudyReminders(value);
                      localStorage.setItem('edumindStudyReminders', value);
                    }}
                  />
                </div>
              </div>

              <div className="settings-card">
                <h3>👤 Account Information</h3>
                <p><strong>Name:</strong> {auth.user.name || 'User'}</p>
                <p><strong>Email:</strong> {auth.user.email}</p>
                <p><strong>Role:</strong> {auth.user.role || 'Student'}</p>
              </div>

              <div className="settings-card">
                <h3>🎓 About EduMind AI</h3>
                <p>AI-Powered Intelligent Learning and Document Analysis System.</p>
                <p>Version 1.0.0</p>
              </div>
            </section>
          )}

        </div>
      </main>
    </div >
  );
}

export default App;