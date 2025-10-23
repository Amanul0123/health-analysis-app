import React, { useState, useEffect } from 'react';
import { healthAPI } from '../services/api';

export default function HealthHistory({ onBack }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await healthAPI.getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Error loading history:', err);
      alert('Error loading history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center py-12">Loading history...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Health History</h2>
          <button onClick={onBack} className="text-indigo-600 hover:text-indigo-800">
            Back to Dashboard
          </button>
        </div>

        {history.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No health assessments yet</p>
        ) : (
          <div className="space-y-4">
            {history.map(record => (
              <div key={record._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-sm text-gray-500">
                      {new Date(record.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <span className="text-2xl font-bold text-indigo-600">{record.overall}/10</span>
                </div>

                <div className="grid grid-cols-5 gap-2 mb-3">
                  {Object.entries(record.scores).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <p className="text-xs text-gray-500 capitalize">{key}</p>
                      <p className="font-semibold text-gray-800">{value}</p>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">{record.recommendation}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}