import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AnnouncementBar({ announcement }) {
  const [dismissed, setDismissed] = useState(false);

  if (!announcement || !announcement.active || dismissed) return null;

  return (
    <aside className="velox-announcement" aria-label="Store Announcement">
      <span>{announcement.text}</span>
      {announcement.link && (
        <Link to={announcement.link} className="velox-announcement-link">
          Explore <ArrowRight size={12} style={{ display: 'inline', marginLeft: 2 }} />
        </Link>
      )}
      <button
        onClick={() => setDismissed(true)}
        className="velox-announcement-close"
        aria-label="Dismiss announcement"
      >
        <X size={14} />
      </button>
    </aside>
  );
}
