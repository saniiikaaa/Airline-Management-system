/**
 * Navigation Header Component
 * Used across all pages
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, useLogout, useIsAdmin } from '../../hooks/useCustom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const logout = useLogout();
  const isAdmin = useIsAdmin();
  const [showMenu, setShowMenu] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => navigate('/')}>
          ✈️ EagleWing Airlines
        </div>

        <nav className="nav-menu">
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <button className="nav-link" onClick={() => navigate('/admin/dashboard')}>
                  Admin Dashboard
                </button>
              )}
              {!isAdmin && (
                <>
                  <button className="nav-link" onClick={() => navigate('/customer/home')}>
                    Home
                  </button>
                  <button className="nav-link" onClick={() => navigate('/search')}>
                    Search Flights
                  </button>
                  <button className="nav-link" onClick={() => navigate('/my-bookings')}>
                    My Bookings
                  </button>
                </>
              )}
              <div className="user-menu">
                <button className="user-button" onClick={() => setShowMenu(!showMenu)}>
                  👤 {user?.name}
                </button>
                {showMenu && (
                  <div className="dropdown-menu">
                    <button onClick={handleLogout} className="dropdown-item">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <button className="nav-link" onClick={() => navigate('/auth/role-selection')}>
                Login
              </button>
              <button className="nav-link primary" onClick={() => navigate('/auth/register')}>
                Register
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
