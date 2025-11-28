import React from 'react';
import { useAuth } from '../context/AuthContext';

const TopBar = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Welcome back!</h2>
        <p className="text-sm text-gray-600">{user?.email}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-medium text-gray-800">{user?.name}</p>
          <p className="text-xs text-gray-600">{user?.role}</p>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
