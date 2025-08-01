
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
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
      } catch (error) {
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch('https://bhasha-sangam-backend.onrender.com/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        },
      });
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      // Always clear the token and reset user state, even if the request fails
      localStorage.removeItem('access_token');
      setUser(null);
      navigate('/');
    }
  };

  // Helper to provide flags and descriptions not present in the backend data
  const languageMeta = {
    'Hindi': { flag: '🕉️', description: 'The most spoken language in India' },
    'Kannada': { flag: '🎭', description: 'Classical language of Karnataka' },
    'Tamil': { flag: '🏺', description: 'Ancient Dravidian language' },
    'Telugu': { flag: '🎪', description: 'Italian of the East' },
    'Marathi': { flag: '🎨', description: 'Language of Maharashtra' },
    'Bengali': { flag: '🎭', description: 'Sweet language of Bengal' },
    'Malayalam': { flag: '🌴', description: 'Language of Kerala' },
    'Gujarati': { flag: '🪔', description: 'Language of Gujarat and business' },
    'Punjabi': { flag: '🌾', description: 'Language of Punjab and Sikhs' },
    'Odia': { flag: '🏛️', description: 'Classical language of Odisha' }
  };

  if (!user) {
    console.log('user not loaded');
    return <div style={{color: 'white', textAlign: 'center', marginTop: '40px'}}>Loading dashboard...</div>;
  }
  console.log('user:', user); // DEBUG

  // Fix: define userLanguages from user.languages or user.progress.languages
  const userLanguages = user.languages || (user.progress ? user.progress.languages : []) || [];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-hero)',
      padding: '20px',
      position: 'relative'
    }}>
      {/* Floating particles for visual appeal */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="floating-action"
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '4px',
              height: '4px',
              background: 'var(--primary-orange)',
              borderRadius: '50%',
              opacity: 0.3,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>

      {/* Enhanced Navigation */}
      <nav className="card" style={{ 
        marginBottom: '40px',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        position: 'relative',
        zIndex: 10
      }}>
        <div className="flex-between">
          <div className="flex" style={{ alignItems: 'center', gap: '30px' }}>
            <h2 className="heading-sm" style={{ 
              color: 'var(--white)',
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: '800'
            }}>
              🚀 LangLearn
            </h2>
            <div className="flex" style={{ gap: '25px' }}>
              <Link 
                to="/" 
                style={{ 
                  textDecoration: 'none', 
                  color: 'var(--white)',
                  transition: 'all var(--transition-normal)',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                🏠 Learn
              </Link>
              <Link 
                to="/progress" 
                style={{ 
                  textDecoration: 'none', 
                  color: 'var(--white)',
                  transition: 'all var(--transition-normal)',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                📊 Progress
              </Link>
              <Link 
                to="/profile" 
                style={{ 
                  textDecoration: 'none', 
                  color: 'var(--white)',
                  transition: 'all var(--transition-normal)',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                👤 Profile
              </Link>
            </div>
          </div>
          <div className="flex" style={{ alignItems: 'center', gap: '20px' }}>
            <span style={{ 
              color: 'var(--white)', 
              fontWeight: '500',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              Welcome back, <strong>{user.name}</strong>! 👋
            </span>
            <button 
              onClick={handleLogout} 
              className="btn btn-sm btn-outline"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'var(--white)'
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        {/* Enhanced Hero Section */}
        <div className="text-center" style={{ marginBottom: '50px' }}>
          <h1 className="heading-xl" style={{ 
            color: 'var(--white)', 
            marginBottom: '20px',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)',
            animation: 'textShimmer 3s ease-in-out infinite'
          }}>
            Your Language Adventure Awaits! ✨
          </h1>
          <p className="text-lg" style={{ 
            color: 'var(--white)', 
            opacity: 0.95,
            maxWidth: '600px',
            margin: '0 auto',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Master 10 beautiful Indian languages through interactive games, quizzes, and flashcards.
            Your journey to multilingual mastery starts here! 🎯
          </p>
        </div>

        {/* Enhanced Stats Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '50px',
          maxWidth: '800px',
          margin: '0 auto 50px auto'
        }}>
          <div className="card" style={{ 
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🏆</div>
            <div className="heading-sm" style={{ color: 'var(--white)', marginBottom: '5px' }}>
              {user.progress && user.progress.languages ? Math.round(user.progress.languages.reduce((acc, lang) => acc + lang.progress, 0) / user.progress.languages.length) + '%' : 'N/A'}
            </div>
            <div style={{ color: 'var(--white)', opacity: 0.9 }}>Overall Progress</div>
          </div>
          <div className="card" style={{ 
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🔥</div>
            <div className="heading-sm" style={{ color: 'var(--white)', marginBottom: '5px' }}>7</div>
            <div style={{ color: 'var(--white)', opacity: 0.9 }}>Active Streak</div>
          </div>
          <div className="card" style={{ 
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⭐</div>
            <div className="heading-sm" style={{ color: 'var(--white)', marginBottom: '5px' }}>1,240</div>
            <div style={{ color: 'var(--white)', opacity: 0.9 }}>Points Earned</div>
          </div>
        </div>

        {/* Enhanced Language Cards Grid */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '25px',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {userLanguages.map((lang, index) => {
            const meta = languageMeta[lang.name] || { flag: '🌐', description: 'A beautiful language' };
            return (
            <div 
              key={index} 
              className="language-card"
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                transition: 'all var(--transition-bounce)',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                transform: hoveredCard === index ? 'translateY(-15px) scale(1.03)' : 'translateY(0) scale(1)'
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="text-center" style={{ marginBottom: '25px' }}>
                <div style={{ 
                  fontSize: '4rem', 
                  marginBottom: '15px',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
                  transition: 'all var(--transition-normal)'
                }}>
                  {meta.flag}
                </div>
                <h3 className="heading-sm" style={{ 
                  marginBottom: '8px',
                  color: 'var(--white)',
                  fontWeight: '700'
                }}>
                  {lang.native}
                </h3>
                <p className="text-base" style={{ 
                  color: 'var(--white)', 
                  opacity: 0.9,
                  marginBottom: '10px',
                  fontWeight: '500'
                }}>
                  {lang.name}
                </p>
                <p className="text-sm" style={{ 
                  color: 'var(--white)', 
                  opacity: 0.85,
                  marginBottom: '20px',
                  fontStyle: 'italic'
                }}>
                  {meta.description}
                </p>
                
                {/* Enhanced Progress Bar */}
                <div className="progress-bar" style={{ 
                  marginBottom: '15px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  height: '10px'
                }}>
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${lang.progress}%`,
                      background: 'var(--gradient-success)'
                    }}
                  />
                </div>
                <p className="text-sm" style={{ 
                  color: 'var(--white)', 
                  opacity: 0.9,
                  fontWeight: '600'
                }}>
                  {lang.progress}% Complete • {lang.wordsLearned} words learned
                </p>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="flex-column" style={{ gap: '12px' }}>
                <Link 
                  to={`/flashcards/${lang.name.toLowerCase()}`} 
                  className="btn btn-primary"
                  style={{ 
                    textDecoration: 'none',
                    background: 'var(--gradient-primary)',
                    fontWeight: '600'
                  }}
                >
                  📚 Study Cards
                </Link>
                <Link 
                  to={`/quiz/${lang.name.toLowerCase()}`} 
                  className="btn btn-secondary"
                  style={{ 
                    textDecoration: 'none',
                    background: 'var(--gradient-accent)',
                    fontWeight: '600'
                  }}
                >
                  🧠 Take Quiz
                </Link>
                <Link 
                  to={`/games/${lang.name.toLowerCase()}`} 
                  className="btn btn-outline"
                  style={{ 
                    textDecoration: 'none',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: 'var(--white)',
                    backdropFilter: 'blur(10px)',
                    fontWeight: '600'
                  }}
                >
                  🎮 Play Games
                </Link>
              </div>
            </div>
          )
        })}
        </div>

        {/* Enhanced CTA Section */}
        <div className="card" style={{ 
          marginTop: '60px',
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🎯</div>
          <h3 className="heading-md" style={{ 
            marginBottom: '15px', 
            color: 'var(--white)',
            fontWeight: '700'
          }}>
            {`Welcome, ${user?.name || 'User'}!`}
          </h3>
          <p style={{ 
            color: 'var(--white)', 
            opacity: 0.9,
            marginBottom: '25px',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '0 auto 25px auto'
          }}>
            Challenge yourself with daily goals, earn achievements, and track your progress 
            across all languages. Your multilingual journey is just beginning! 🌟
          </p>
          <div className="flex-center" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <Link to="/progress" className="btn btn-primary btn-lg">
              📊 View Progress
            </Link>
            <Link to="/profile" className="btn btn-outline btn-lg" style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: 'var(--white)'
            }}>
              ⚙️ Settings
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
