import { useState } from 'react';
import { SuggestionTag } from "../ui/sugTag";
import { useRecoilValue } from "recoil";
import { isGeneratingState } from "../lib/atom";
import { IsGenerating } from "../ui/isGenerating";
import { api } from "../api";

import ForwardIcon from '@mui/icons-material/Forward';

export const Playground = () => {
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFinalOut, setIsFinalOut] = useState(false);
  const isGenerating = useRecoilValue(isGeneratingState);
  const [baseIdea, setBaseIdea] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({
    powerSupply: '',
    size: '',
    usageType: '',
  });
  const [document, setDocument] = useState('');
  const [loading, setLoading] = useState(false);
  const [showLoadingCards, setShowLoadingCards] = useState(false);
  const [showDocLoading, setShowDocLoading] = useState(false);

  const handleFollowUp = async () => {
    setLoading(true);
    setShowLoadingCards(true);
    try {
      const res = await api.post('/api/generate-followup-questions', { baseIdea });
      setQuestions(res.data.questions || []);
      setHasGenerated(true);
      setIsProcessing(false);
    } catch (err) {
      console.error('Error generating follow-up questions:', err);
    } finally {
      setLoading(false);
      setShowLoadingCards(false);
    }
  };

  const handleGenerateSpec = async () => {
    setLoading(true);
    setShowDocLoading(true);
    try {
      const res = await api.post('/api/generate-pcb-spec', {
        baseIdea,
        ...answers,
      });
      setDocument(res.data.document || '');
      setIsProcessing(true);
      setIsFinalOut(true);
    } catch (err) {
      console.error('Error generating PCB spec:', err);
    } finally {
      setLoading(false);
      setIsProcessing(false);
      setIsFinalOut(false);
      setShowDocLoading(false);
    }
  };

  const LoadingDots = ({ size = 'small' }) => (
    <div className="flex space-x-1">
      {[...Array(3)].map((_, i) => (
        <div 
          key={i}
          className={`rounded-full bg-stone-400 animate-bounce ${
            size === 'small' ? 'w-2 h-2' : 'w-3 h-3'
          }`}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );

  return (
    <div className="px-4 lg:px-12 py-6 w-full max-w-screen-2xl mx-auto">
      {!isGenerating && !hasGenerated && (
        <div className="pt-8 md:pt-12 lg:pt-16 mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold font-serif text-gray-800">
            Hello AbhiDiva
          </h1>
          <span className="text-xl sm:text-2xl md:text-3xl text-stone-500 font-medium font-serif">
            What can I do for you today?
          </span>
        </div>
      )}

      <div className="space-y-8 w-full">
        {/* All Cards Container */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Input Card */}
          <div className="flex-1 min-w-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 hover:shadow-md transition-all duration-300 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-white font-bold">
                  1
                </div>
                <h2 className="text-md font-medium text-gray-800">
                  What are you trying to build?
                </h2>
              </div>
              <textarea
                className="w-full flex-grow p-4 border border-stone-300 text-sm text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent resize-none"
                placeholder="Describe your PCB idea..."
                value={baseIdea}
                onChange={(e) => setBaseIdea(e.target.value)}
              />
             <div className="mt-4 flex justify-end">
  <button
    className="w-10 h-10 rounded-full bg-stone-600 hover:bg-stone-700 text-white text-sm font-medium transition-colors duration-200 flex items-center justify-center"
    onClick={handleFollowUp}
    disabled={loading || !baseIdea.trim()}
  >
    <ForwardIcon fontSize="small" />
  </button>
</div>

            </div>
          </div>

          {/* Loading Question Cards */}
          {showLoadingCards && (
            <>
              {[...Array(3)].map((_, idx) => (
                <div key={idx} className="flex-1 min-w-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-white font-bold">
                        {idx + 2}
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="h-5 w-32 bg-stone-200 rounded animate-pulse"></div>
                        <LoadingDots />
                      </div>
                    </div>
                    <div className="w-full flex-grow p-4 border border-stone-200 rounded-lg animate-pulse bg-stone-100"></div>
                  </div>
                </div>
              ))}
            </>
          )}

          {/* Actual Question Cards */}
          {questions.length > 0 && (
            <>
              {questions.map((q, idx) => {
                const field =
                  idx === 0 ? 'powerSupply' :
                  idx === 1 ? 'size' : 'usageType';

                return (
                  <div key={idx} className="flex-1 min-w-0">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 hover:shadow-md transition-all duration-300 h-full flex flex-col">
                      <div className="flex gap-3 mb-4">
                        <div className="px-4 py-2 h-10 rounded-full bg-stone-800 flex items-center justify-center text-white font-bold">
                          {idx + 2}
                        </div>
                        <h2 className="text-md font-medium text-gray-800">
                          {q}
                        </h2>
                      </div>
                      <textarea
                        className="w-full flex-grow p-4 border border-stone-300 text-sm text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent resize-none"
                        placeholder="Your answer..."
                        value={answers[field]}
                        onChange={(e) =>
                          setAnswers((prev) => ({
                            ...prev,
                            [field]: e.target.value,
                          }))
                        }
                      />
                      {idx === questions.length - 1 && (
                        <div className="mt-4 flex justify-end">
  <button
    className="w-10 h-10 bg-stone-600 hover:bg-stone-700 text-white text-sm font-medium rounded-full transition-colors duration-200 flex items-center justify-center"
    onClick={handleGenerateSpec}
    disabled={loading || Object.values(answers).some(a => !a.trim())}
  >
    <ForwardIcon fontSize="small" />
  </button>
</div>

                      )}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Suggestion Tags */}
        {!isGenerating && !hasGenerated && (
          <div className="flex justify-center pt-8">
            <SuggestionTag />
          </div>
        )}

        {/* Document Loading State */}
        {showDocLoading && (
          <div className="pt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Generating Requirement Document
                </h3>
                <LoadingDots size="large" />
              </div>
              <div className="bg-stone-50 p-4 md:p-6 rounded-lg h-64 animate-pulse"></div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {!showDocLoading && isProcessing ? (
          <div className="flex justify-center items-center py-12">
            <IsGenerating />
          </div>
        ) : (
          <div>
            {!isFinalOut ? (
              document && (
                <div className="pt-8">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Generated Requirement Document:
                    </h3>
                    <div className="bg-stone-50 p-4 md:p-6 rounded-lg">
                      <pre className="whitespace-pre-wrap font-mono text-xs md:text-sm text-gray-700 leading-relaxed">
                        {document}
                      </pre>
                    </div>
                  </div>
                </div>
              )
            ) : (
              <div className="flex justify-center items-center py-12">
                <IsGenerating />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};