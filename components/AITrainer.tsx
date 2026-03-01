import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Send, Loader2, Dumbbell } from 'lucide-react';

const AITrainer: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!goal) return;
    
    setLoading(true);
    setResponse(null);

    try {
      const apiKey = process.env.API_KEY || ''; // In a real app this would be properly secured
      if (!apiKey) {
        setResponse("API Key is missing. Please configure the environment.");
        setLoading(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const prompt = `
        Act as an expert fitness trainer for "Muscle Man Fitness". 
        Create a SHORT, concise 3-step workout advice plan for a client with the following details:
        Goal: ${goal}
        Fitness Level: ${level}
        
        Keep it motivating and energetic. Use bullet points. Limit to 100 words.
      `;

      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setResponse(result.text || "Sorry, I couldn't generate a plan right now. Please try again.");
    } catch (error) {
      console.error(error);
      setResponse("An error occurred while connecting to the AI trainer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-trainer" className="py-20 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-brand-dark/10"></div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand/20 text-brand border border-brand/30 text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4 mr-2" />
              POWERED BY GEMINI AI
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              ASK THE <span className="text-brand">AI TRAINER</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Not sure where to start? Tell our AI coach your main goal, and get an instant, personalized mini-plan to kickstart your journey at Muscle Man Fitness.
            </p>
            
            <div className="space-y-4 bg-neutral-900 p-6 rounded-lg border border-neutral-800 shadow-2xl">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">What is your main fitness goal?</label>
                <input 
                  type="text" 
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., Lose belly fat, Build chest muscle..."
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Experience Level</label>
                <select 
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <button 
                onClick={generatePlan}
                disabled={loading || !goal}
                className="w-full bg-gradient-to-r from-brand to-brand-dark text-white font-bold py-3 rounded-md flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><span className="mr-2">GENERATE PLAN</span> <Send className="w-4 h-4" /></>}
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-xl p-8 min-h-[300px] flex flex-col items-center justify-center text-center shadow-2xl relative">
              
              {/* Decorative Icon Background */}
              <Dumbbell className="absolute text-neutral-800 w-64 h-64 opacity-20 rotate-12" />

              {!response && !loading && (
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-10 h-10 text-gray-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-300">Your plan will appear here</h3>
                  <p className="text-gray-500 mt-2">Enter your details to get started.</p>
                </div>
              )}

              {loading && (
                <div className="relative z-10">
                   <div className="w-16 h-16 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                   <p className="text-brand font-medium animate-pulse">Designing your workout...</p>
                </div>
              )}

              {response && (
                <div className="relative z-10 text-left w-full animate-fade-in-up">
                  <div className="flex items-center mb-4">
                     <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center mr-3">
                        <Dumbbell className="w-6 h-6 text-white" />
                     </div>
                     <div>
                       <h3 className="text-lg font-bold text-white">Muscle Man AI Says:</h3>
                       <p className="text-xs text-brand">Personalized for {level}</p>
                     </div>
                  </div>
                  <div className="prose prose-invert prose-sm max-w-none text-gray-300 bg-neutral-950/50 p-4 rounded-lg border border-neutral-800">
                    <pre className="whitespace-pre-wrap font-sans text-sm">{response}</pre>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500 italic">This is AI-generated advice. Consult a real trainer at our gym for safety.</p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AITrainer;