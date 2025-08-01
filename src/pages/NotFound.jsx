import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--gradient-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="card text-center">
        <h1 className="heading-xl" style={{ marginBottom: '20px', color: 'var(--primary-orange)' }}>404</h1>
        <p className="text-lg" style={{ color: 'var(--gray-600)', marginBottom: '20px' }}>
          Oops! Page not found
        </p>
        <a href="/" className="btn btn-primary">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;