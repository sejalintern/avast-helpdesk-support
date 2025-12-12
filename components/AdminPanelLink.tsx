
import React from 'react';
import { Link } from 'react-router-dom';
import { PHONE_NUMBER_DIGITS } from '../constants';

const AdminPanelLink: React.FC = () => {
  if (process.env.NODE_ENV === 'production') {
    return null; // Don't show in production
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Link
        to={`/admin-${PHONE_NUMBER_DIGITS}`}
        className="bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 flex items-center justify-center text-sm transition-colors duration-200"
        aria-label="Go to Admin Panel"
        title="Admin Panel (Development Only)"
      >
        Admin
      </Link>
    </div>
  );
};

export default AdminPanelLink;
