import React from "react";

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

const Learn = () => {
  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--gradient-hero)",
      color: "var(--white)",
      padding: "40px"
    }}>
      <h1 className="heading-md" style={{ marginBottom: "32px", fontWeight: 700, textAlign: 'center' }}>
        📖 Explore Languages
      </h1>
      <div className="flex-wrap" style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
        {Object.entries(languageMeta).map(([lang, meta]) => (
          <div key={lang} className="language-card" style={{
            background: 'rgba(255,255,255,0.10)',
            borderRadius: '18px',
            boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
            padding: '32px 24px',
            minWidth: '260px',
            maxWidth: '300px',
            textAlign: 'center',
            marginBottom: '20px',
            backdropFilter: 'blur(12px)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{meta.flag}</div>
            <h2 className="heading-sm" style={{ marginBottom: '8px', fontWeight: 700 }}>{lang}</h2>
            <p style={{ color: 'var(--gray-200)', marginBottom: '20px', minHeight: '40px', opacity: 0.95 }}>{meta.description}</p>
            <div className="flex-center" style={{ gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={`/flashcards/${lang.toLowerCase()}`} className="btn btn-primary" style={{ textDecoration: 'none', fontWeight: 600 }}>
                📚 Study Cards
              </a>
              <a href={`/quiz/${lang.toLowerCase()}`} className="btn btn-secondary" style={{ textDecoration: 'none', fontWeight: 600 }}>
                🧠 Take Quiz
              </a>
              <a href={`/games/${lang.toLowerCase()}`} className="btn btn-outline" style={{ textDecoration: 'none', fontWeight: 600 }}>
                🎮 Play Games
              </a>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .language-card:hover {
          box-shadow: 0 8px 32px rgba(0,0,0,0.18);
          transform: translateY(-4px) scale(1.03);
          transition: all 0.2s;
        }
      `}</style>
    </div>
  );
};

export default Learn;
