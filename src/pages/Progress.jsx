import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Progress = () => {
  const [user, setUser] = useState(null);
const [progress, setProgress] = useState(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('access_token');
        const response = await fetch('http://localhost:8000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error('Not authenticated');
        }
        const data = await response.json();
        setUser(data);
        // Optionally fetch progress if needed
        try {
          const progressResponse = await fetch('http://localhost:8000/api/progress', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
          if (progressResponse.ok) {
            const progressData = await progressResponse.json();
            setProgress(progressData);
          } else {
            setProgress(null);
          }
        } catch {
          setProgress(null);
        }
      } catch (error) {
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  // Mock progress data
  const progressData = {
    languages: [
      { 
        name: 'Hindi', 
        native: 'हिंदी',
        progress: 65, 
        wordsLearned: 180, 
        quizzesTaken: 12, 
        streak: 7,
        color: 'var(--primary-orange)'
      },
      { 
        name: 'Kannada', 
        native: 'ಕನ್ನಡ',
        progress: 40, 
        wordsLearned: 95, 
        quizzesTaken: 8, 
        streak: 3,
        color: 'var(--primary-green)'
      },
      { 
        name: 'Tamil', 
        native: 'தமிழ்',
        progress: 30, 
        wordsLearned: 72, 
        quizzesTaken: 5, 
        streak: 2,
        color: 'var(--primary-blue)'
      },
      { 
        name: 'Telugu', 
        native: 'తెలుగు',
        progress: 55, 
        wordsLearned: 134, 
        quizzesTaken: 9, 
        streak: 5,
        color: 'var(--primary-purple)'
      },
      { 
        name: 'Marathi', 
        native: 'मराठी',
        progress: 20, 
        wordsLearned: 48, 
        quizzesTaken: 3, 
        streak: 1,
        color: '#FF9800'
      },
      { 
        name: 'Bengali', 
        native: 'বাংলা',
        progress: 75, 
        wordsLearned: 220, 
        quizzesTaken: 15, 
        streak: 12,
        color: '#4CAF50'
      },
      { 
        name: 'Malayalam', 
        native: 'മലയാളം',
        progress: 35, 
        wordsLearned: 88, 
        quizzesTaken: 6, 
        streak: 4,
        color: '#2196F3'
      }
    ],
    weeklyActivity: [
      { day: 'Mon', minutes: 45, words: 12 },
      { day: 'Tue', minutes: 30, words: 8 },
      { day: 'Wed', minutes: 60, words: 15 },
      { day: 'Thu', minutes: 25, words: 6 },
      { day: 'Fri', minutes: 40, words: 10 },
      { day: 'Sat', minutes: 55, words: 14 },
      { day: 'Sun', minutes: 35, words: 9 }
    ],
    achievements: [
      { title: 'First Steps', description: 'Complete your first lesson', earned: true, icon: '👶' },
      { title: 'Word Master', description: 'Learn 100 words', earned: true, icon: '📚' },
      { title: 'Quiz Champion', description: 'Score 100% on 5 quizzes', earned: true, icon: '🏆' },
      { title: 'Streak Master', description: 'Maintain 7-day streak', earned: true, icon: '🔥' },
      { title: 'Polyglot', description: 'Study 3 languages', earned: true, icon: '🌍' },
      { title: 'Dedication', description: 'Study for 30 days', earned: false, icon: '💪' },
      { title: 'Speed Learner', description: 'Complete 50 lessons', earned: false, icon: '⚡' },
      { title: 'Perfect Week', description: 'Study every day for a week', earned: false, icon: '✨' }
    ]
  };

  const totalWordsLearned = progressData.languages.reduce((sum, lang) => sum + lang.wordsLearned, 0);
  const totalQuizzes = progressData.languages.reduce((sum, lang) => sum + lang.quizzesTaken, 0);
  const longestStreak = Math.max(...progressData.languages.map(lang => lang.streak));
  const averageProgress = Math.round(progressData.languages.reduce((sum, lang) => sum + lang.progress, 0) / progressData.languages.length);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-primary)',
      padding: '20px'
    }}>
      {/* Navigation */}
      <nav className="card" style={{ marginBottom: '30px' }}>
        <div className="flex-between">
          <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-orange)' }}>
            ← Back to Dashboard
          </Link>
          <h2 className="heading-sm" style={{ color: 'var(--gray-800)' }}>📊 Your Learning Progress</h2>
          <Link to="/profile" style={{ textDecoration: 'none', color: 'var(--gray-800)' }}>
            👤 Profile
          </Link>
        </div>
      </nav>

      <div className="container">
        {/* Overview Stats */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📚</div>
            <h3 className="heading-sm" style={{ color: 'var(--primary-orange)' }}>{totalWordsLearned}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Words Learned</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🧠</div>
            <h3 className="heading-sm" style={{ color: 'var(--primary-green)' }}>{totalQuizzes}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Quizzes Taken</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🔥</div>
            <h3 className="heading-sm" style={{ color: 'var(--warning)' }}>{longestStreak}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Day Streak</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📈</div>
            <h3 className="heading-sm" style={{ color: 'var(--primary-blue)' }}>{averageProgress}%</h3>
            <p style={{ color: 'var(--gray-800)' }}>Avg Progress</p>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="card" style={{ marginBottom: '30px' }}>
          <h3 className="heading-sm" style={{ marginBottom: '20px', color: 'var(--gray-800)' }}>
            📅 Weekly Activity
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(7, 1fr)', 
            gap: '10px',
            marginBottom: '20px'
          }}>
            {progressData.weeklyActivity.map((day, index) => (
              <div key={index} className="text-center">
                <div style={{ 
                  background: 'var(--gradient-accent)',
                  height: `${day.minutes * 2}px`,
                  minHeight: '20px',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'end',
                  justifyContent: 'center',
                  color: 'var(--white)',
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}>
                  {day.minutes}m
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-800)' }}>{day.day}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-center" style={{ color: 'var(--gray-700)' }}>
            Daily study time in minutes
          </p>
        </div>

        {/* Language Progress */}
        <div className="card" style={{ marginBottom: '30px' }}>
          <h3 className="heading-sm" style={{ marginBottom: '20px', color: 'var(--gray-800)' }}>
            🌍 Language Progress
          </h3>
          <div style={{ display: 'grid', gap: '20px' }}>
            {progressData.languages.map((lang, index) => (
              <div key={index} style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 3fr 1fr', 
                alignItems: 'center',
                gap: '15px',
                padding: '15px',
                background: 'var(--gray-50)',
                borderRadius: 'var(--radius-md)'
              }}>
                <div>
                  <h4 style={{ marginBottom: '5px', color: 'var(--gray-800)' }}>{lang.name}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>{lang.native}</p>
                </div>
                <div>
                  <div className="flex-between" style={{ marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                      {lang.wordsLearned} words
                    </span>
                    <span style={{ fontSize: '0.875rem', fontWeight: '600', color: lang.color }}>
                      {lang.progress}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${lang.progress}%`,
                        background: lang.color
                      }}
                    ></div>
                  </div>
                </div>
                <div className="text-center">
                  <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>🔥</div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                    {lang.streak} days
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="card">
          <h3 className="heading-sm" style={{ marginBottom: '20px', color: 'var(--gray-800)' }}>
            🏆 Achievements
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '15px'
          }}>
            {progressData.achievements.map((achievement, index) => (
              <div 
                key={index} 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '15px',
                  borderRadius: 'var(--radius-md)',
                  background: achievement.earned ? 'rgba(76, 175, 80, 0.1)' : 'var(--gray-100)',
                  border: achievement.earned ? '2px solid var(--success)' : '2px solid var(--gray-300)',
                  opacity: achievement.earned ? 1 : 0.6
                }}
              >
                <div style={{ fontSize: '2rem', marginRight: '15px' }}>
                  {achievement.icon}
                </div>
                <div>
                  <h4 style={{ 
                    marginBottom: '5px', 
                    color: achievement.earned ? 'var(--success)' : 'var(--gray-600)' 
                  }}>
                    {achievement.title}
                  </h4>
                  <p style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--gray-600)',
                    margin: 0
                  }}>
                    {achievement.description}
                  </p>
                </div>
                {achievement.earned && (
                  <div style={{ marginLeft: 'auto', fontSize: '1.5rem' }}>✅</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;