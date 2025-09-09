import React, { useState } from 'react';
import type { Quiz } from '../types';
import { X, CheckCircle, XCircle, ChevronLeft, ChevronRight, RotateCcw, Save, PlusCircle, MinusCircle } from 'lucide-react';
import EditableField from './EditableField';

interface QuizViewProps {
  quiz: Quiz;
  onClose: () => void;
  onComplete: () => void;
  editMode: boolean;
  onSaveChanges: (quiz: Quiz) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ quiz, onClose, onComplete, editMode, onSaveChanges }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [editableQuiz, setEditableQuiz] = useState<Quiz>(quiz);

  const totalQuestions = editableQuiz.questions.length;
  const currentQuestion = editableQuiz.questions[currentQuestionIndex];

  const handleSelectAnswer = (optionIndex: number) => {
    if (selectedAnswers[currentQuestionIndex] !== undefined) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };
  
  const calculateScore = () => {
    return editableQuiz.questions.reduce((score, question, index) => {
        return selectedAnswers[index] === question.correctAnswerIndex ? score + 1 : score;
    }, 0);
  };
  
  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
  }
  
  const handleCloseAndComplete = () => {
    onComplete();
  };

  // --- Edit Mode Handlers ---
  const handleQuizChange = (field: keyof Quiz | `questions.${number}.${keyof Quiz['questions'][0]}` | `questions.${number}.options.${number}`, value: any) => {
    setEditableQuiz(prevQuiz => {
        const newQuiz = JSON.parse(JSON.stringify(prevQuiz));
        const keys = (field as string).split('.');
        let current = newQuiz;
        for (let i = 0; i < keys.length - 1; i++) {
            current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = value;
        return newQuiz;
    });
  };

  const addQuestion = () => {
    const newQuestion = { question: "New Question", options: ["Option 1", "Option 2"], correctAnswerIndex: 0 };
    setEditableQuiz(prev => ({ ...prev, questions: [...prev.questions, newQuestion] }));
  };
  const removeQuestion = (index: number) => {
    setEditableQuiz(prev => ({...prev, questions: prev.questions.filter((_, i) => i !== index)}));
    if(currentQuestionIndex >= index && currentQuestionIndex > 0) setCurrentQuestionIndex(currentQuestionIndex - 1);
  };
  const addOption = (qIndex: number) => {
    const newOptions = [...editableQuiz.questions[qIndex].options, "New Option"];
    handleQuizChange(`questions.${qIndex}.options`, newOptions);
  };
  const removeOption = (qIndex: number, oIndex: number) => {
    const newOptions = editableQuiz.questions[qIndex].options.filter((_, i) => i !== oIndex);
    handleQuizChange(`questions.${qIndex}.options`, newOptions);
  };

  if (editMode) {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 max-h-[90vh] flex flex-col">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X size={24} /></button>
                <EditableField value={editableQuiz.title} onChange={(val) => handleQuizChange('title', val)} viewMode="creator" tagName="h2" className="text-2xl font-bold text-center text-yellow-400 mb-4" placeholder="Quiz Title" />
                <div className="overflow-y-auto pr-2 space-y-4">
                    {editableQuiz.questions.map((q, qIndex) => (
                        <div key={qIndex} className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                            <div className="flex justify-between items-center mb-2">
                                <EditableField value={q.question} onChange={(val) => handleQuizChange(`questions.${qIndex}.question`, val)} viewMode="creator" className="flex-grow font-semibold" placeholder={`Question ${qIndex + 1}`} />
                                <button onClick={() => removeQuestion(qIndex)} className="ml-2 text-red-500 hover:text-red-400"><MinusCircle size={18} /></button>
                            </div>
                            <div className="space-y-2 mt-2">
                                {q.options.map((opt, oIndex) => (
                                    <div key={oIndex} className="flex items-center gap-2">
                                        <input type="radio" name={`q${qIndex}_correct`} checked={q.correctAnswerIndex === oIndex} onChange={() => handleQuizChange(`questions.${qIndex}.correctAnswerIndex`, oIndex)} className="accent-yellow-500" />
                                        <EditableField value={opt} onChange={(val) => handleQuizChange(`questions.${qIndex}.options.${oIndex}`, val)} viewMode="creator" className="flex-grow" placeholder={`Option ${oIndex + 1}`} />
                                        <button onClick={() => removeOption(qIndex, oIndex)} className="text-red-500 hover:text-red-400"><MinusCircle size={16} /></button>
                                    </div>
                                ))}
                                <button onClick={() => addOption(qIndex)} className="flex items-center gap-1 text-sm text-green-400 hover:text-green-300"><PlusCircle size={14}/> Add Option</button>
                            </div>
                        </div>
                    ))}
                    <button onClick={addQuestion} className="w-full flex justify-center items-center gap-2 py-2 bg-slate-700 rounded-md hover:bg-slate-600 font-semibold"><PlusCircle size={18} /> Add Question</button>
                </div>
                <div className="mt-6 flex justify-end gap-4 border-t border-slate-700 pt-4">
                    <button onClick={() => onSaveChanges(editableQuiz)} className="px-6 py-2 bg-yellow-500 text-slate-900 font-bold rounded-md hover:bg-yellow-400 flex items-center gap-2"><Save size={18} /> Save Changes</button>
                </div>
            </div>
        </div>
    );
  }

  // Student View...
  const selectedAnswer = selectedAnswers[currentQuestionIndex];
  const hasAnswered = selectedAnswer !== undefined;

  const renderQuestionView = () => (
    <>
        <div className="mb-6">
            <p className="text-center text-sm font-semibold text-gray-400 mb-2">
                Question {currentQuestionIndex + 1} of {totalQuestions}
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}></div>
            </div>
        </div>
        <p className="text-xl md:text-2xl font-bold text-center mb-8">{currentQuestion.question}</p>
        <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = currentQuestion.correctAnswerIndex === index;
                let buttonClass = "w-full text-left p-4 rounded-lg border-2 border-slate-600 hover:bg-slate-700 transition-colors disabled:cursor-not-allowed";
                if (hasAnswered) {
                    if (isCorrect) buttonClass += " bg-green-500/30 border-green-500";
                    else if (isSelected && !isCorrect) buttonClass += " bg-red-500/30 border-red-500";
                }
                return (
                    <button key={index} onClick={() => handleSelectAnswer(index)} disabled={hasAnswered} className={buttonClass}>
                       <div className="flex items-center justify-between">
                         <span>{option}</span>
                         {hasAnswered && isSelected && !isCorrect && <XCircle className="text-red-400" />}
                         {hasAnswered && isCorrect && <CheckCircle className="text-green-400" />}
                       </div>
                    </button>
                );
            })}
        </div>
        <div className="mt-10 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
            <button onClick={handlePrevious} disabled={currentQuestionIndex === 0} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 rounded-md hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronLeft size={18} /> Previous
            </button>
            {currentQuestionIndex < totalQuestions - 1 ? (
                <button onClick={handleNext} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-yellow-500 text-slate-900 font-bold rounded-md hover:bg-yellow-400">
                    Next Question <ChevronRight size={18} />
                </button>
            ) : (
                <button onClick={() => setShowResults(true)} className="w-full sm:w-auto px-6 py-2 bg-green-600 text-white font-bold rounded-md hover:bg-green-500">
                    See Results
                </button>
            )}
        </div>
    </>
  );

  const renderResultsView = () => {
    const score = calculateScore();
    return (
        <div className="text-center">
            <h2 className="text-3xl font-extrabold text-yellow-400">Quiz Complete!</h2>
            <p className="text-4xl font-bold mt-4">You Scored</p>
            <p className="text-7xl font-bold my-4 text-yellow-400">{score} / {totalQuestions}</p>
            <div className="flex justify-center gap-4 mt-8">
                <button onClick={handleReset} className="flex items-center gap-2 px-6 py-3 bg-slate-700 rounded-md hover:bg-slate-600">
                    <RotateCcw size={18} /> Retake Quiz
                </button>
                <button onClick={handleCloseAndComplete} className="px-8 py-3 bg-yellow-500 text-slate-900 font-bold rounded-md hover:bg-yellow-400">
                    Close
                </button>
            </div>
            <div className="mt-10 text-left max-h-[40vh] overflow-y-auto pr-2">
                <h3 className="text-xl font-bold mb-4">Review Your Answers</h3>
                {editableQuiz.questions.map((q, i) => (
                    <div key={i} className="p-4 mb-3 bg-slate-800 rounded-lg">
                        <p className="font-semibold">{i + 1}. {q.question}</p>
                        <p className={`mt-2 text-sm ${selectedAnswers[i] === q.correctAnswerIndex ? 'text-green-400' : 'text-red-400'}`}>
                            Your Answer: {q.options[selectedAnswers[i]] || "Not Answered"}
                        </p>
                        <p className="text-sm text-green-400">
                           Correct Answer: {q.options[q.correctAnswerIndex]}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
  };
  
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 max-h-[95vh] flex flex-col">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-center text-yellow-400 mb-2">{editableQuiz.title}</h2>
            <div className="flex-grow overflow-y-auto pr-2">
                {showResults ? renderResultsView() : renderQuestionView()}
            </div>
        </div>
    </div>
  );
};

export default QuizView;