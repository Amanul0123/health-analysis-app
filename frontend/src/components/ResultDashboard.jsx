import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

export default function ResultDashboard({ result, onBack }) {
  const pieData = [
    { name: 'Sleep', value: result.scores.sleep, color: '#6366f1' },
    { name: 'Appetite', value: result.scores.appetite, color: '#8b5cf6' },
    { name: 'Stress', value: result.scores.stress, color: '#ec4899' },
    { name: 'Activity', value: result.scores.activity, color: '#f59e0b' },
    { name: 'Mood', value: result.scores.mood, color: '#10b981' }
  ];

  const barData = Object.entries(result.scores).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    score: value
  }));

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Health Analysis Results</h2>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Overall Health Score</p>
              <p className="text-5xl font-bold">{result.overall}/10</p>
            </div>
            <TrendingUp className="w-16 h-16 opacity-80" />
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <h3 className="font-semibold text-gray-800 mb-2">Recommendation</h3>
          <p className="text-gray-700">{result.recommendation}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Health Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={(entry) => entry.name}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Metric Scores</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Bar dataKey="score" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <button
          onClick={onBack}
          className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}