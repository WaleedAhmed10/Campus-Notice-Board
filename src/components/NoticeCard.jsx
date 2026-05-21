import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const CATEGORY_COLORS = {
  Academic: '#4A90E2',
  Event: '#E2A64A',
  Urgent: '#E24A4A',
  General: '#5CB85C',
  Announcement: '#9B59B6'
};

export default function NoticeCard({ notice, session, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const isAuthor = session?.user?.id === notice.user_id;
  const postedDate = new Date(notice.created_at);
  const now = new Date();
  const isRecent = (now - postedDate) < 24 * 60 * 60 * 1000;

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this notice?')) return;
    
    setDeleting(true);
    try {
      const { error } = await supabase
        .from('notices')
        .delete()
        .eq('id', notice.id);
      
      if (error) throw error;
      onDelete();
    } catch (err) {
      console.error('Error deleting notice:', err.message);
      alert('Failed to delete notice');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours} hours ago`;
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`notice-card ${isRecent ? 'recent' : ''}`}>
      <div className="notice-header">
        <div className="notice-meta">
          <span 
            className="category-badge"
            style={{ backgroundColor: CATEGORY_COLORS[notice.category] || '#6c757d' }}
          >
            {notice.category}
          </span>
          <span className="notice-author">
            📝 {notice.profiles?.display_name || notice.profiles?.email?.split('@')[0] || 'User'}
          </span>
        </div>
        {isAuthor && (
          <button 
            onClick={handleDelete} 
            className="delete-btn"
            disabled={deleting}
            title="Delete notice"
          >
            {deleting ? '⌛' : '🗑️'}
          </button>
        )}
      </div>
      
      <h3 className="notice-title">{notice.title}</h3>
      <p className="notice-body">{notice.body}</p>
      
      <div className="notice-footer">
        <span className="notice-time">
          🕒 {formatDate(postedDate)}
        </span>
        {isRecent && <span className="new-badge">New!</span>}
      </div>
    </div>
  );
}