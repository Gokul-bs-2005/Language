import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    favoriteLanguage: 'hindi',
    learningGoal: 'casual',
    studyReminder: true,
    soundEffects: true
  });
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
// Only set user info, not progress. If you want to show progress, fetch it separately.
      } catch (error) {
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  // Profile update not implemented in backend. Remove handleSave or implement in backend.

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    navigate('/');
  };


  const stats = {
    totalStudyTime: '25 hours',
    wordsLearned: 534,
    quizzesTaken: 47,
    perfectScores: 12,
    joinDate: 'January 2024',
    longestStreak: 12
  };

  if (!user) return null;

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-purple)',
      padding: '20px'
    }}>
      {/* Navigation */}
      <nav className="card" style={{ marginBottom: '30px' }}>
        <div className="flex-between">
          <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-orange)' }}>
            ← Back to Dashboard
          </Link>
          <h2 className="heading-sm" style={{ color: 'var(--gray-800)' }}>👤 Profile</h2>
          <Link to="/progress" style={{ textDecoration: 'none', color: 'var(--gray-800)' }}>
            📊 Progress
          </Link>
        </div>
      </nav>

      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Profile Header */}
        <div className="card card-lg" style={{ marginBottom: '30px', textAlign: 'center' }}>
          <div style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '50%', 
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            margin: '0 auto 20px'
          }}>
            👤
          </div>
          <h1 className="heading-lg" style={{ marginBottom: '10px', color: 'var(--gray-800)' }}>
            {user.username}
          </h1>
          <p style={{ color: 'var(--gray-800)', marginBottom: '20px' }}>{user.email}</p>
          <div className="flex-center" style={{ gap: '15px' }}>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="btn btn-primary"
            >
              {isEditing ? 'Cancel' : '✏️ Edit Profile'}
            </button>
            <button onClick={handleLogout} className="btn btn-outline">
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⏱️</div>
            <h3 className="heading-sm" style={{ color: 'var(--primary-orange)' }}>{stats.totalStudyTime}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Study Time</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📚</div>
            <h3 className="heading-sm" style={{ color: 'var(--primary-green)' }}>{stats.wordsLearned}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Words Learned</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎯</div>
            <h3 className="heading-sm" style={{ color: 'var(--primary-blue)' }}>{stats.perfectScores}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Perfect Scores</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔥</div>
            <h3 className="heading-sm" style={{ color: 'var(--warning)' }}>{stats.longestStreak}</h3>
            <p style={{ color: 'var(--gray-800)' }}>Day Streak</p>
          </div>
        </div>

        {/* Profile Information */}
        <div className="card" style={{ marginBottom: '30px' }}>
          <h3 className="heading-sm" style={{ marginBottom: '20px', color: 'var(--gray-800)' }}>
            📋 Profile Information
          </h3>
          
          {isEditing ? (
            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              <div className="form-group">
                <label className="label">Name</label>
                <input
                  type="text"
                  className="input"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label className="label">Favorite Language</label>
                <select 
                  className="input"
                  value={formData.favoriteLanguage}
                  onChange={(e) => setFormData({...formData, favoriteLanguage: e.target.value})}
                >
                  <option value="hindi">Hindi (हिंदी)</option>
                  <option value="kannada">Kannada (ಕನ್ನಡ)</option>
                  <option value="tamil">Tamil (தமிழ்)</option>
                  <option value="telugu">Telugu (తెలుగు)</option>
                  <option value="marathi">Marathi (मराठी)</option>
                  <option value="bengali">Bengali (বাংলা)</option>
                  <option value="malayalam">Malayalam (മലയാളം)</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="label">Learning Goal</label>
                <select 
                  className="input"
                  value={formData.learningGoal}
                  onChange={(e) => setFormData({...formData, learningGoal: e.target.value})}
                >
                  <option value="casual">Casual Learning</option>
                  <option value="serious">Serious Study</option>
                  <option value="professional">Professional Use</option>
                  <option value="travel">Travel Preparation</option>
                </select>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    checked={formData.studyReminder}
                    onChange={(e) => setFormData({...formData, studyReminder: e.target.checked})}
                    style={{ width: '18px', height: '18px' }}
                  />
                  <span>Daily Study Reminders</span>
                </label>
                
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    checked={formData.soundEffects}
                    onChange={(e) => setFormData({...formData, soundEffects: e.target.checked})}
                    style={{ width: '18px', height: '18px' }}
                  />
                  <span>Sound Effects</span>
                </label>
              </div>
              
              <div className="flex-center" style={{ gap: '15px' }}>
                <button type="submit" className="btn btn-primary">
                  💾 Save Changes
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsEditing(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'grid', gap: '15px' }}>
              <div className="flex-between">
                <span style={{ float: 'right', fontWeight: 600, color: 'var(--gray-900)' }}>{user.created_at ? new Date(user.created_at).toLocaleString('default', { month: 'long', year: 'numeric' }) : 'N/A'}</span>
                <span style={{ fontWeight: '600' }}>{user.username}</span>
              </div>
              <div className="flex-between">
                <span style={{ color: 'var(--gray-800)' }}>Email:</span>
                <span style={{ fontWeight: '600' }}>{user.email}</span>
              </div>
              <div className="flex-between">
                <span style={{ color: 'var(--gray-800)' }}>Favorite Language:</span>
                <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                  {formData.favoriteLanguage}
                </span>
              </div>
              <div className="flex-between">
                <span style={{ color: 'var(--gray-800)' }}>Learning Goal:</span>
                <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                  {formData.learningGoal.replace('-', ' ')}
                </span>
              </div>
              <div className="flex-between">
                <span style={{ color: 'var(--gray-800)' }}>Member Since:</span>
                <span style={{ fontWeight: '600' }}>{stats.joinDate}</span>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="heading-sm" style={{ marginBottom: '20px', color: 'var(--gray-800)' }}>
            🎯 Recent Activity
          </h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {[
              { action: 'Completed Hindi Quiz', time: '2 hours ago', icon: '🧠', color: 'var(--success)' },
              { action: 'Learned 15 new Kannada words', time: '5 hours ago', icon: '📚', color: 'var(--primary-blue)' },
              { action: 'Achieved 7-day streak!', time: '1 day ago', icon: '🔥', color: 'var(--warning)' },
              { action: 'Perfect score on Tamil quiz', time: '2 days ago', icon: '⭐', color: 'var(--primary-green)' },
              { action: 'Started learning Telugu', time: '3 days ago', icon: '🌟', color: 'var(--primary-purple)' }
            ].map((activity, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                padding: '15px',
                background: 'var(--gray-50)',
                borderRadius: 'var(--radius-md)',
                borderLeft: `4px solid ${activity.color}`
              }}>
                <div style={{ fontSize: '1.5rem', marginRight: '15px' }}>
                  {activity.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: '600', marginBottom: '5px' }}>{activity.action}</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-800)', margin: 0 }}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;