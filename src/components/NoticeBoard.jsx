import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import NoticeCard from './NoticeCard';
import NoticeForm from './NoticeForm';

const CATEGORIES = ['All', 'Academic', 'Event', 'Urgent', 'General', 'Announcement'];

export default function NoticeBoard({ session }) {
  const [notices, setNotices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fetchNotices = async () => {
    try {
      let query = supabase
        .from('notices')
        .select(`
          *,
          profiles!notices_user_id_fkey (email, display_name)
        `)
        .order('created_at', { ascending: false });

      if (selectedCategory !== 'All') {
        query = query.eq('category', selectedCategory);
      }

      const { data, error } = await query;
      if (error) throw error;
      setNotices(data || []);
    } catch (err) {
      console.error('Error fetching notices:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, [selectedCategory, refreshTrigger]);

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('notices-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'notices' },
        () => {
          fetchNotices();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedCategory]);

  const handleNoticePosted = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleNoticeDeleted = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="notice-board">
      <div className="board-header">
        <h2>Community Notices</h2>
        
        <div className="filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {session && (
        <NoticeForm 
          session={session} 
          onNoticePosted={handleNoticePosted}
        />
      )}

      <div className="notices-container">
        {loading ? (
          <div className="loading-notices">
            <div className="loading-spinner-small"></div>
            <p>Loading notices...</p>
          </div>
        ) : notices.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <p>No notices in this category</p>
            {session && <small>Be the first to post!</small>}
          </div>
        ) : (
          notices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              session={session}
              onDelete={handleNoticeDeleted}
            />
          ))
        )}
      </div>
    </div>
  );
}