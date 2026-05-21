import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const CATEGORIES = ['Academic', 'Event', 'Urgent', 'General', 'Announcement'];

export default function NoticeForm({ session, onNoticePosted }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const { error: insertError } = await supabase
        .from('notices')
        .insert([
          {
            title: title.trim(),
            body: body.trim(),
            category,
            user_id: session.user.id,
          },
        ]);

      if (insertError) throw insertError;

      // Reset form
      setTitle('');
      setBody('');
      setCategory(CATEGORIES[0]);
      onNoticePosted();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="notice-form-container">
      <h3>📝 Post a New Notice</h3>
      <form onSubmit={handleSubmit} className="notice-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={100}
              placeholder="Enter notice title..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="body">Message</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={4}
            maxLength={500}
            placeholder="Write your notice here..."
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Posting...' : '📢 Post Notice'}
        </button>
      </form>
    </div>
  );
}