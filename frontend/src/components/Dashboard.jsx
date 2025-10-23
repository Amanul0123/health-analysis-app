import React from 'react';
import { Activity, History } from 'lucide-react';

export default function Dashboard({ user, onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Welcome back, {user.name}!</h1>
        <p className="text-gray-600 mb-8">Track your daily health and get personalized insights</p>

        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate('form')}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-xl hover:shadow-lg transition"
          >
            <Activity className="w-12 h-12 mb-3" />
            <h3 className="text-xl font-semibold mb-2">New Assessment</h3>
            <p className="text-sm opacity-90">Submit your daily health metrics</p>
          </button>

          <button
            onClick={() => onNavigate('history')}
            className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-6 rounded-xl hover:shadow-lg transition"
          >
            <History className="w-12 h-12 mb-3" />
            <h3 className="text-xl font-semibold mb-2">View History</h3>
            <p className="text-sm opacity-90">See your past assessments</p>
          </button>
        </div>
      </div>
    </div>
  );
}