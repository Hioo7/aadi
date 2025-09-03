import { useState } from 'react';
import { api } from '../api';

export const Abhi = () => {
  const [baseIdea, setBaseIdea] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({
    powerSupply: '',
    size: '',
    usageType: '',
  });
  const [document, setDocument] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFollowUp = async () => {
    setLoading(true);
    try {
      const res = await api.post('/api/generate-followup-questions', { baseIdea });
      setQuestions(res.data.questions || []);
    } catch (err) {
      console.error('Error generating follow-up questions:', err);
    }
    setLoading(false);
  };

  const handleGenerateSpec = async () => {
    setLoading(true);
    try {
      const res = await api.post('/api/generate-pcb-spec', {
        baseIdea,
        ...answers,
      });
      setDocument(res.data.document || '');
    } catch (err) {
      console.error('Error generating PCB spec:', err);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center text-blue-700">PCB Requirement Generator</h1>

      <textarea
        className="w-full p-4 border rounded-lg shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Describe your PCB idea..."
        value={baseIdea}
        onChange={(e) => setBaseIdea(e.target.value)}
      ></textarea>

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
        onClick={handleFollowUp}
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Generate Follow-up Questions'}
      </button>

      {questions.length > 0 && (
        <div className="bg-gray-100 p-6 rounded-lg shadow-md space-y-4">
          <h3 className="text-xl font-semibold text-gray-700">Answer These Questions:</h3>
          {questions.map((q, idx) => (
            <div key={idx} className="space-y-1">
              <label className="block text-gray-600 font-medium">{q}</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={
                  idx === 0
                    ? answers.powerSupply
                    : idx === 1
                    ? answers.size
                    : answers.usageType
                }
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [idx === 0
                      ? 'powerSupply'
                      : idx === 1
                      ? 'size'
                      : 'usageType']: e.target.value,
                  }))
                }
              />
            </div>
          ))}
          <button
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            onClick={handleGenerateSpec}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate PCB Requirement'}
          </button>
        </div>
      )}

      {document && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Generated Requirement Document:</h3>
          <pre className="whitespace-pre-wrap text-sm text-gray-800 bg-gray-100 p-4 rounded-md overflow-auto">
            {document}
          </pre>
        </div>
      )}
    </div>
  );
};
