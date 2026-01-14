
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { AppView, AssessmentState, RestSuggestion, HistoryRecord } from './types';
import { WORD_PAIRS } from './constants';
import Splash from './components/Splash';
import Assessment from './components/Assessment';
import Suggestions from './components/Suggestions';
import RiverView from './components/RiverView';
import NavBar from './components/NavBar';
import { getRestSuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.SPLASH);
  const [prevView, setPrevView] = useState<AppView | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [suggestion, setSuggestion] = useState<RestSuggestion | null>(null);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [assessmentState, setAssessmentState] = useState<AssessmentState>(() => {
    const initial: AssessmentState = {};
    WORD_PAIRS.forEach(p => initial[p.id] = 50);
    return initial;
  });

  // Define view hierarchy for transition direction
  const viewOrder = [AppView.SPLASH, AppView.ASSESSMENT, AppView.SUGGESTIONS, AppView.RIVER];
  
  const handleSetView = (nextView: AppView) => {
    if (nextView !== view) {
      setPrevView(view);
      setView(nextView);
    }
  };

  const handleUpdateAssessment = useCallback((id: string, val: number) => {
    setAssessmentState(prev => ({ ...prev, [id]: val }));
  }, []);

  const handleConfirm = async () => {
    setIsSubmitting(true);
    handleSetView(AppView.SUGGESTIONS);
    try {
      const result = await getRestSuggestions(assessmentState);
      setSuggestion(result);
      
      const newRecord: HistoryRecord = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        label: result.title,
        values: { ...assessmentState },
        color: 'bg-primary/20'
      };
      setHistory(prev => [newRecord, ...prev]);
    } catch (err) {
      console.error("Failed to fetch suggestions", err);
      const fallback: RestSuggestion = {
        title: "平和均衡",
        energyLevel: "均 衡",
        source: "当前的内心状态相对稳定。",
        action: "继续保持这种状态，进行轻度的深呼吸即可。",
        quote: "静能生慧，定能生力。"
      };
      setSuggestion(fallback);
      
      const newRecord: HistoryRecord = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        label: fallback.title,
        values: { ...assessmentState },
        color: 'bg-soft-grey/20'
      };
      setHistory(prev => [newRecord, ...prev]);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    document.body.classList.add('no-scrollbar');
  }, []);

  // Helper to determine animation class based on direction
  const getTransitionClass = (targetView: AppView) => {
    const currentIndex = viewOrder.indexOf(view);
    const prevIndex = viewOrder.indexOf(prevView || AppView.SPLASH);
    const targetIndex = viewOrder.indexOf(targetView);

    if (view === targetView) return "active";

    // If it's the view we just left
    if (prevView === targetView) {
      return currentIndex > targetIndex ? "exit-to-right" : "exit-to-left";
    }

    // Default hidden states
    return targetIndex > currentIndex ? "enter-from-right" : "enter-from-left";
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-display selection:bg-primary/10">
      <div className="view-transition-container">
        
        {/* Splash View */}
        <div className={`view-layer ${getTransitionClass(AppView.SPLASH)}`}>
           <Splash onStart={() => handleSetView(AppView.ASSESSMENT)} />
        </div>

        {/* Assessment View */}
        <div className={`view-layer ${getTransitionClass(AppView.ASSESSMENT)}`}>
          <Assessment 
            state={assessmentState} 
            onUpdate={handleUpdateAssessment}
            onConfirm={handleConfirm}
            isSubmitting={isSubmitting}
          />
        </div>

        {/* Suggestions View */}
        <div className={`view-layer ${getTransitionClass(AppView.SUGGESTIONS)}`}>
          <Suggestions 
            suggestion={suggestion} 
            isLoading={isSubmitting} 
          />
        </div>

        {/* River View */}
        <div className={`view-layer ${getTransitionClass(AppView.RIVER)}`}>
          <RiverView history={history} />
        </div>

      </div>

      {view !== AppView.SPLASH && (
        <NavBar currentView={view} setView={handleSetView} />
      )}
    </div>
  );
};

export default App;
