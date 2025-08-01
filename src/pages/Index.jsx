import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const languageMeta = [
  { name: 'हिंदी', english: 'Hindi', flag: '🕉️', description: 'The most spoken language in India' },
  { name: 'ಕನ್ನಡ', english: 'Kannada', flag: '🎭', description: 'Classical language of Karnataka' },
  { name: 'தமிழ்', english: 'Tamil', flag: '🏺', description: 'Ancient Dravidian language' },
  { name: 'తెలుగు', english: 'Telugu', flag: '🎪', description: 'Italian of the East' },
  { name: 'मराठी', english: 'Marathi', flag: '🎨', description: 'Language of Maharashtra' },
  { name: 'বাংলা', english: 'Bengali', flag: '🎭', description: 'Sweet language of Bengal' },
  { name: 'മലയാളം', english: 'Malayalam', flag: '🌴', description: 'Language of Kerala' },
  { name: 'ગુજરાતી', english: 'Gujarati', flag: '🪔', description: 'Language of Gujarat and business' },
  { name: 'ਪੰਜਾਬੀ', english: 'Punjabi', flag: '🌾', description: 'Language of Punjab and Sikhs' },
  { name: 'ଓଡ଼ିଆ', english: 'Odia', flag: '🏛️', description: 'Classical language of Odisha' }
];

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const response = await fetch('http://localhost:8000/api/auth/me', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
          if (response.ok) {
            setIsLoggedIn(true);
          } else {
            localStorage.removeItem('access_token');
            setIsLoggedIn(false);
          }
        } catch (error) {
          console.error('Auth check failed:', error);
          setIsLoggedIn(false);
        }
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8000/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout failed', error);
    }
    localStorage.removeItem('access_token');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-primary)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      position: 'relative'
    }}>
      {isLoggedIn ? (
        <Link 
          to="/dashboard" 
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            padding: '10px 20px',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            transition: 'all 0.2s ease',
            zIndex: 10
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          📋 Go to Dashboard
        </Link>
      ) : (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          display: 'flex',
          gap: '15px',
          zIndex: 10
        }}>
          <Link 
            to="/login" 
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-md)',
              fontSize: '1rem',
              fontWeight: '600',
              textDecoration: 'none',
              background: 'transparent',
              color: 'var(--white)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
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
            🔑 Login
          </Link>
          <Link 
            to="/signup" 
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-md)',
              fontSize: '1rem',
              fontWeight: '600',
              textDecoration: 'none',
              background: 'var(--primary-500)',
              color: 'var(--white)',
              border: 'none',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              e.target.background = 'var(--primary-600)';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.background = 'var(--primary-500)';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.15)';
            }}
          >
            🚀 Start Your Journey
          </Link>
        </div>
      )}

      <div className="container text-center" style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        margin: `${isLoggedIn ? '60px' : '0'} auto 0`, 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h1 className="heading-xl" style={{ 
          color: 'var(--white)', 
          marginBottom: '20px',
          fontSize: '3rem',
          fontWeight: '800',
          background: 'linear-gradient(90deg, #fff, #ffd6ff, #e7c6ff, #c8b6ff, #b8c0ff, #bbd0ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          {isLoggedIn ? 'Welcome Back!' : '🇮🇳 Bhasha Sangam'}
        </h1>
        <p className="text-lg" style={{ 
          color: 'rgba(255, 255, 255, 0.9)', 
          marginBottom: '40px',
          fontSize: '1.25rem',
          maxWidth: '600px',
          marginLeft: 'auto',
          marginRight: 'auto',
          textShadow: '0 1px 3px rgba(0,0,0,0.2)'
        }}>
          {isLoggedIn ? 'Ready to continue learning?' : 'Master 7 Beautiful Indian Languages'}
        </p>
        
        {isLoggedIn ? (
          <div style={{ 
            marginTop: '60px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            maxWidth: '1000px'
          }}>
            {languageMeta.map((lang, index) => (
              <div key={index} className="language-card" style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                background: 'rgba(255,255,255,0.10)',
                borderRadius: '18px',
                boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
                padding: '32px 24px',
                textAlign: 'center',
                backdropFilter: 'blur(12px)'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{lang.flag}</div>
                <h3 className="heading-sm" style={{ marginBottom: '8px', fontWeight: 700 }}>{lang.name} <span style={{fontWeight:400, color:'var(--gray-200)', fontSize:'1rem'}}>({lang.english})</span></h3>
                <p style={{ color: 'var(--gray-200)', marginBottom: '20px', minHeight: '40px', opacity: 0.95 }}>{lang.description}</p>
                <div className="flex-center" style={{ gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '10px' }}>
                  <a href={`/flashcards/${lang.english.toLowerCase()}`} className="btn btn-primary" style={{ textDecoration: 'none', fontWeight: 600 }}>
                    📚 Study Cards
                  </a>
                  <a href={`/quiz/${lang.english.toLowerCase()}`} className="btn btn-secondary" style={{ textDecoration: 'none', fontWeight: 600 }}>
                    🧠 Take Quiz
                  </a>
                  <a href={`/games/${lang.english.toLowerCase()}`} className="btn btn-outline" style={{ textDecoration: 'none', fontWeight: 600 }}>
                    🎮 Play Games
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ 
            marginTop: '20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            width: '100%',
            maxWidth: '1200px',
            padding: '0 20px',
            justifyContent: 'center'
          }}>
            {languageMeta.map((lang, index) => (
              <div key={index} className="language-card" style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                background: 'rgba(255,255,255,0.10)',
                borderRadius: '18px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                padding: '30px 20px',
                textAlign: 'center',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 12px 28px rgba(0,0,0,0.15)'
                }
              }}>
                <div style={{ 
                  fontSize: '3.5rem', 
                  marginBottom: '16px',
                  filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
                }}>
                  {lang.flag}
                </div>
                <h3 className="heading-sm" style={{ 
                  marginBottom: '8px', 
                  fontWeight: 700,
                  fontSize: '1.5rem',
                  color: 'var(--white)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  {lang.name}
                </h3>
                <p style={{ 
                  color: 'rgba(255, 255, 255, 0.9)', 
                  marginBottom: '20px', 
                  minHeight: '40px',
                  fontSize: '0.95rem',
                  lineHeight: '1.5'
                }}>
                  {lang.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

export default Index;