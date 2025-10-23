import React, { useState } from 'react';
import { Moon, Coffee, Brain, Activity, Heart } from 'lucide-react';
import { healthAPI } from '../services/api';

export default function HealthForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    sleep: '5',
    appetite: '5',
    stress: '5',
    activity: '5',
    mood: '5'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await healthAPI.submitAssessment(formData);
      onSubmit(result);
    } catch (err) {
      alert('Error submitting assessment: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const FormField = ({ icon: Icon, label, name, description }) => (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="flex items-center mb-2">
        <Icon className="w-5 h-5 text-indigo-600 mr-2" />
        <label className="font-semibold text-gray-700">{label}</label>
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <input
        type="range"
        min="1"
        max="10"
        value={formData[name]}
        onChange={(e) => handleChange(name, e.target.value)}
        className="w-full"
      />
      <div className="flex justify-between text-sm text-gray-500 mt-1">
        <span>Poor (1)</span>
        <span className="font-bold text-indigo-600">{formData[name]}</span>
        <span>Excellent (10)</span>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">Daily Health Assessment</h2>
        <p className="text-gray-600 mb-6">Rate your health metrics on a scale of 1-10</p>

        <div className="space-y-4">
          <FormField
            icon={Moon}
            label="Sleep Quality"
            name="sleep"
            description="How well did you sleep last night?"
          />
          <FormField
            icon={Coffee}
            label="Appetite"
            name="appetite"
            description="How would you rate your appetite today?"
          />
          <FormField
            icon={Brain}
            label="Stress Level"
            name="stress"
            description="How stressed do you feel? (1=Very stressed, 10=Relaxed)"
          />
          <FormField
            icon={Activity}
            label="Physical Activity"
            name="activity"
            description="How active were you today?"
          />
          <FormField
            icon={Heart}
            label="Overall Mood"
            name="mood"
            description="How would you describe your mood?"
          />

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Submit Assessment'}
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}