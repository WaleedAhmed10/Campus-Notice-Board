import { supabase } from '../lib/supabaseClient';

export default function Navbar({ session }) {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-icon">📢</span>
        <h1>Campus Notice Board</h1>
      </div>
      
      <div className="nav-status">
        {session ? (
          <div className="user-info">
            <span className="user-email">
              {session.user.email}
            </span>
            <button onClick={handleSignOut} className="signout-btn">
              Sign Out
            </button>
          </div>
        ) : (
          <span className="guest-badge">Guest Mode (Read Only)</span>
        )}
      </div>
    </nav>
  );
}