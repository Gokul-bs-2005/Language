import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const Quiz = () => {
  const { language } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizType, setQuizType] = useState('multiple-choice');
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [streak, setStreak] = useState(0);
  const [hints, setHints] = useState(3);

  // Enhanced quiz data with more interactive elements - works for all languages
  const getQuizData = (lang) => {
    const commonQuizData = {
      'multiple-choice': [
        {
          question: lang === 'hindi' ? "What does 'नमस्ते' mean?" : 
                   lang === 'gujarati' ? "What does 'નમસ્તે' mean?" :
                   lang === 'punjabi' ? "What does 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ' mean?" :
                   lang === 'odia' ? "What does 'ନମସ୍କାର' mean?" :
                   "What does 'Hello' mean?",
          options: ["Hello", "Goodbye", "Thank you", "Sorry"],
          correct: 0,
          type: "multiple-choice",
          hint: "It's a greeting used when meeting someone",
          difficulty: "easy"
        },
        {
          question: lang === 'hindi' ? "Which word means 'Water'?" :
                   lang === 'gujarati' ? "Which word means 'Water'?" :
                   lang === 'punjabi' ? "Which word means 'Water'?" :
                   lang === 'odia' ? "Which word means 'Water'?" :
                   "Which word means 'Water'?",
          options: lang === 'hindi' ? ["पानी", "आग", "हवा", "मिट्टी"] :
                  lang === 'gujarati' ? ["પાણી", "આગ", "હવા", "માટી"] :
                  lang === 'punjabi' ? ["ਪਾਣੀ", "ਅੱਗ", "ਹਵਾ", "ਮਿੱਟੀ"] :
                  lang === 'odia' ? ["ପାଣି", "ଅଗ୍ନି", "ବାୟୁ", "ମାଟି"] :
                  ["Water", "Fire", "Air", "Earth"],
          correct: 0,
          type: "multiple-choice",
          hint: "Essential for life, you drink it every day",
          difficulty: "easy"
        },
        {
          question: lang === 'hindi' ? "How do you say 'Thank you'?" :
                   lang === 'gujarati' ? "How do you say 'Thank you'?" :
                   lang === 'punjabi' ? "How do you say 'Thank you'?" :
                   lang === 'odia' ? "How do you say 'Thank you'?" :
                   "How do you say 'Thank you'?",
          options: lang === 'hindi' ? ["नमस्ते", "धन्यवाद", "अलविदा", "माफ़ करें"] :
                  lang === 'gujarati' ? ["નમસ્તે", "આભાર", "અલવિદા", "માફ કરો"] :
                  lang === 'punjabi' ? ["ਸਤ ਸ੍ਰੀ ਅਕਾਲ", "ਧਨਵਾਦ", "ਅਲਵਿਦਾ", "ਮਾਫ਼ ਕਰੋ"] :
                  lang === 'odia' ? ["ନମସ୍କାର", "ଧନ୍ୟବାଦ", "ବିଦାୟ", "କ୍ଷମା କରନ୍ତୁ"] :
                  ["Hello", "Thank you", "Goodbye", "Sorry"],
          correct: 1,
          type: "multiple-choice",
          hint: "You say this when someone helps you",
          difficulty: "medium"
        },
        {
          question: lang === 'hindi' ? "What is the meaning of 'घर'?" :
                   lang === 'gujarati' ? "What is the meaning of 'ઘર'?" :
                   lang === 'punjabi' ? "What is the meaning of 'ਘਰ'?" :
                   lang === 'odia' ? "What is the meaning of 'ଘର'?" :
                   "What is the meaning of 'Home'?",
          options: ["School", "Office", "Home", "Market"],
          correct: 2,
          type: "multiple-choice",
          hint: "The place where you live with your family",
          difficulty: "easy"
        },
        {
          question: lang === 'hindi' ? "Which word means 'Friend'?" :
                   lang === 'gujarati' ? "Which word means 'Friend'?" :
                   lang === 'punjabi' ? "Which word means 'Friend'?" :
                   lang === 'odia' ? "Which word means 'Friend'?" :
                   "Which word means 'Friend'?",
          options: lang === 'hindi' ? ["दुश्मन", "दोस्त", "पड़ोसी", "शिक्षक"] :
                  lang === 'gujarati' ? ["દુશ્મન", "મિત્ર", "પાડોશી", "શિક્ષક"] :
                  lang === 'punjabi' ? ["ਦੁਸ਼ਮਣ", "ਦੋਸਤ", "ਗੁਆਂਢੀ", "ਅਧਿਆਪਕ"] :
                  lang === 'odia' ? ["ଶତ୍ରୁ", "ବନ୍ଧୁ", "ପଡ଼ୋଶୀ", "ଶିକ୍ଷକ"] :
                  ["Enemy", "Friend", "Neighbor", "Teacher"],
          correct: 1,
          type: "multiple-choice",
          hint: "Someone close to you who you enjoy spending time with",
          difficulty: "medium"
        }
      ],
      'drag-drop': [
        {
          question: lang === 'hindi' ? "Match the Hindi words with their English meanings:" :
                   lang === 'gujarati' ? "Match the Gujarati words with their English meanings:" :
                   lang === 'punjabi' ? "Match the Punjabi words with their English meanings:" :
                   lang === 'odia' ? "Match the Odia words with their English meanings:" :
                   "Match the words with their English meanings:",
          pairs: lang === 'hindi' ? [
            { hindi: "सूर्य", english: "Sun" },
            { hindi: "चाँद", english: "Moon" },
            { hindi: "तारा", english: "Star" },
            { hindi: "आकाश", english: "Sky" }
          ] : lang === 'gujarati' ? [
            { hindi: "સૂર્ય", english: "Sun" },
            { hindi: "ચંદ્ર", english: "Moon" },
            { hindi: "તારો", english: "Star" },
            { hindi: "આકાશ", english: "Sky" }
          ] : lang === 'punjabi' ? [
            { hindi: "ਸੂਰਜ", english: "Sun" },
            { hindi: "ਚੰਦ", english: "Moon" },
            { hindi: "ਤਾਰਾ", english: "Star" },
            { hindi: "ਅਸਮਾਨ", english: "Sky" }
          ] : lang === 'odia' ? [
            { hindi: "ସୂର୍ଯ୍ୟ", english: "Sun" },
            { hindi: "ଚନ୍ଦ୍ର", english: "Moon" },
            { hindi: "ତାରା", english: "Star" },
            { hindi: "ଆକାଶ", english: "Sky" }
          ] : [
            { hindi: "Sun", english: "Sun" },
            { hindi: "Moon", english: "Moon" },
            { hindi: "Star", english: "Star" },
            { hindi: "Sky", english: "Sky" }
          ],
          type: "drag-drop"
        }
      ],
      'matching': [
        {
          question: "Match the opposites:",
          leftColumn: lang === 'hindi' ? ["बड़ा", "दिन", "गर्म", "खुश"] :
                     lang === 'gujarati' ? ["મોટું", "દિવસ", "ગરમ", "ખુશ"] :
                     lang === 'punjabi' ? ["ਵੱਡਾ", "ਦਿਨ", "ਗਰਮ", "ਖੁਸ਼"] :
                     lang === 'odia' ? ["ବଡ଼", "ଦିନ", "ଗରମ", "ଖୁସି"] :
                     ["Big", "Day", "Hot", "Happy"],
          rightColumn: lang === 'hindi' ? ["छोटा", "रात", "ठंडा", "उदास"] :
                      lang === 'gujarati' ? ["નાનું", "રાત", "ઠંડું", "ઉદાસ"] :
                      lang === 'punjabi' ? ["ਛੋਟਾ", "ਰਾਤ", "ਠੰਡਾ", "ਉਦਾਸ"] :
                      lang === 'odia' ? ["ଛୋଟ", "ରାତି", "ଥଣ୍ଡା", "ଦୁଃଖୀ"] :
                      ["Small", "Night", "Cold", "Sad"],
          correctPairs: [[0,0], [1,1], [2,2], [3,3]],
          type: "matching"
        }
      ]
    };
    return commonQuizData;
  };

  const [questions, setQuestions] = useState(getQuizData(language)['multiple-choice']);

  // Timer effect
  useEffect(() => {
    let interval;
    if (isTimerActive && timeLeft > 0 && !showResult && !quizComplete) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showResult) {
      handleTimeUp();
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft, showResult, quizComplete]);

  useEffect(() => {
    const quizData = getQuizData(language);
    setQuestions(quizData[quizType]);
    setCurrentQuestion(0);
    setScore(0);
    setQuizComplete(false);
    setSelectedAnswer(null);
    setShowResult(false);
    setTimeLeft(30);
    setStreak(0);
    setIsTimerActive(true);
  }, [quizType, language]);

  const handleTimeUp = () => {
    setSelectedAnswer(null);
    setShowResult(true);
    setIsTimerActive(false);
    setStreak(0);
  };

  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    setIsTimerActive(false);
    
    const currentQ = questions[currentQuestion];
    if (currentQ.type === 'multiple-choice' && answerIndex === currentQ.correct) {
      setScore(score + 1);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
  };

  const useHint = () => {
    if (hints > 0) {
      setHints(hints - 1);
      // Logic to show hint could be implemented here
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(30);
      setIsTimerActive(true);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setQuizComplete(false);
    setSelectedAnswer(null);
    setShowResult(false);
    setTimeLeft(30);
    setStreak(0);
    setHints(3);
    setIsTimerActive(true);
  };

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData("text/plain", item);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, zone) => {
    e.preventDefault();
    const item = e.dataTransfer.getData("text/plain");
    console.log(`Dropped ${item} on ${zone}`);
  };

  const currentQ = questions[currentQuestion];

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'var(--gradient-success)',
        padding: '20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div className="card card-lg text-center" style={{ 
          maxWidth: '600px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ 
            fontSize: '5rem', 
            marginBottom: '25px',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
          }}>
            {percentage >= 80 ? '🏆' : percentage >= 60 ? '🎉' : '💪'}
          </div>
          <h1 className="heading-lg" style={{ 
            color: 'var(--white)', 
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Quiz Complete! ✨
          </h1>
          <div className="heading-md" style={{ 
            color: 'var(--white)', 
            marginBottom: '20px',
            fontWeight: '700'
          }}>
            {score} / {questions.length}
          </div>
          <div className="progress-bar" style={{ marginBottom: '20px' }}>
            <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
          </div>
          <p className="text-lg" style={{ 
            marginBottom: '30px',
            color: 'var(--white)',
            opacity: 0.9
          }}>
            {percentage >= 80 ? 'Outstanding! You\'re a language master! 🌟' : 
             percentage >= 60 ? 'Great job! Keep practicing to improve! 📚' : 
             'Don\'t give up! Every expert was once a beginner! 💪'}
          </p>
          <div className="flex-center" style={{ gap: '15px', flexWrap: 'wrap' }}>
            <button onClick={resetQuiz} className="btn btn-primary">
              🔄 Try Again
            </button>
            <Link to={`/flashcards/${language}`} className="btn btn-secondary">
              📚 Study Cards
            </Link>
            <Link to={`/games/${language}`} className="btn btn-outline" style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              color: 'var(--white)'
            }}>
              🎮 Play Games
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-purple)',
      padding: '20px'
    }}>
      {/* Enhanced Navigation */}
      <nav className="card" style={{ 
        marginBottom: '30px',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(25px)'
      }}>
        <div className="flex-between">
          <Link to="/dashboard" style={{ 
            textDecoration: 'none', 
            color: 'var(--white)',
            transition: 'all var(--transition-normal)',
            padding: '8px 16px',
            borderRadius: 'var(--radius-sm)'
          }}>
            ← Back to Dashboard
          </Link>
          <h2 className="heading-sm" style={{ 
            textTransform: 'capitalize',
            color: 'var(--white)',
            fontWeight: '700'
          }}>
            🧠 {language} Quiz Challenge
          </h2>
          <div className="flex" style={{ gap: '15px', alignItems: 'center' }}>
            <div style={{ 
              color: 'var(--white)', 
              fontWeight: '600',
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '5px 10px',
              borderRadius: 'var(--radius-sm)',
              backdropFilter: 'blur(10px)'
            }}>
              ⏱️ {timeLeft}s
            </div>
            <div style={{ color: 'var(--white)' }}>
              {currentQuestion + 1} / {questions.length}
            </div>
          </div>
        </div>
      </nav>

      {/* Quiz Type Selector with enhanced styling */}
      <div className="card" style={{ 
        marginBottom: '30px',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(25px)'
      }}>
        <div className="text-center" style={{ marginBottom: '20px' }}>
          <h3 className="heading-sm" style={{ color: 'var(--white)' }}>Choose Your Challenge:</h3>
        </div>
        <div className="flex-center" style={{ gap: '15px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setQuizType('multiple-choice')}
            className={`btn ${quizType === 'multiple-choice' ? 'btn-primary' : 'btn-outline'}`}
            style={quizType !== 'multiple-choice' ? {
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              color: 'var(--white)'
            } : {}}
          >
            📝 Multiple Choice
          </button>
          <button 
            onClick={() => setQuizType('drag-drop')}
            className={`btn ${quizType === 'drag-drop' ? 'btn-primary' : 'btn-outline'}`}
            style={quizType !== 'drag-drop' ? {
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              color: 'var(--white)'
            } : {}}
          >
            🎯 Drag & Drop
          </button>
          <button 
            onClick={() => setQuizType('matching')}
            className={`btn ${quizType === 'matching' ? 'btn-primary' : 'btn-outline'}`}
            style={quizType !== 'matching' ? {
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              color: 'var(--white)'
            } : {}}
          >
            🔗 Matching
          </button>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Enhanced Progress Bar */}
        <div style={{ 
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: 'var(--radius-md)',
          padding: '10px',
          marginBottom: '30px'
        }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ 
              width: `${((currentQuestion + 1) / questions.length) * 100}%`
            }}></div>
          </div>
          <div className="flex-between" style={{ marginTop: '10px', color: 'var(--white)', fontSize: '0.9rem' }}>
            <span>Progress: {currentQuestion + 1}/{questions.length}</span>
            <span>Score: {score} | Streak: {streak} 🔥</span>
          </div>
        </div>

        {/* Enhanced Question Card */}
        <div className="card card-lg" style={{ 
          marginBottom: '30px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div className="flex-between" style={{ marginBottom: '20px' }}>
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '5px 15px',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--white)',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>
              {currentQ.difficulty || 'medium'} level
            </div>
            <button 
              onClick={useHint}
              disabled={hints === 0}
              className="btn btn-sm"
              style={{
                background: hints > 0 ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                color: 'var(--white)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(10px)'
              }}
            >
              💡 Hints: {hints}
            </button>
          </div>
          
          <h2 className="heading-md text-center" style={{ 
            marginBottom: '30px', 
            color: 'var(--white)',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {currentQ.question}
          </h2>

          {/* Multiple Choice Questions with enhanced styling */}
          {currentQ.type === 'multiple-choice' && (
            <div style={{ display: 'grid', gap: '15px' }}>
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  className={`quiz-option ${selectedAnswer === index ? 'selected' : ''} ${
                    showResult ? (index === currentQ.correct ? 'correct' : selectedAnswer === index ? 'incorrect' : '') : ''
                  }`}
                  style={{
                    padding: '20px',
                    textAlign: 'left',
                    fontSize: '1.1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: 'var(--white)',
                    fontWeight: '500'
                  }}
                >
                  <span style={{ 
                    fontWeight: '700', 
                    marginRight: '12px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    padding: '2px 8px',
                    borderRadius: '50%',
                    fontSize: '0.9rem'
                  }}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          )}

          {/* Drag and Drop Questions - keep existing code but enhance styling */}
          {currentQ.type === 'drag-drop' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
              <div>
                <h3 style={{ 
                  marginBottom: '15px', 
                  textAlign: 'center',
                  color: 'var(--white)',
                  fontWeight: '600'
                }}>
                  Drag these words:
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {currentQ.pairs.map((pair, index) => (
                    <div
                      key={index}
                      className="drag-item"
                      draggable
                      onDragStart={(e) => handleDragStart(e, pair.hindi)}
                      style={{ 
                        textAlign: 'center',
                        background: 'var(--gradient-accent)',
                        boxShadow: 'var(--shadow-md)'
                      }}
                    >
                      {pair.hindi}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 style={{ 
                  marginBottom: '15px', 
                  textAlign: 'center',
                  color: 'var(--white)',
                  fontWeight: '600'
                }}>
                  Drop on meanings:
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {currentQ.pairs.map((pair, index) => (
                    <div
                      key={index}
                      className="drop-zone"
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, pair.english)}
                      style={{ 
                        textAlign: 'center', 
                        padding: '20px',
                        color: 'var(--white)',
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(15px)'
                      }}
                    >
                      {pair.english}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Matching Questions - keep existing code but enhance styling */}
          {currentQ.type === 'matching' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
              <div>
                <h3 style={{ 
                  marginBottom: '15px', 
                  textAlign: 'center',
                  color: 'var(--white)',
                  fontWeight: '600'
                }}>
                  Column A:
                </h3>
                {currentQ.leftColumn.map((item, index) => (
                  <div key={index} className="quiz-option" style={{ 
                    marginBottom: '12px', 
                    textAlign: 'center',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(15px)',
                    color: 'var(--white)'
                  }}>
                    {item}
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ 
                  marginBottom: '15px', 
                  textAlign: 'center',
                  color: 'var(--white)',
                  fontWeight: '600'
                }}>
                  Column B:
                </h3>
                {currentQ.rightColumn.map((item, index) => (
                  <div key={index} className="quiz-option" style={{ 
                    marginBottom: '12px', 
                    textAlign: 'center',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(15px)',
                    color: 'var(--white)'
                  }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Result and Navigation */}
        {showResult && (
          <div className="card text-center" style={{ 
            marginBottom: '20px',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(25px)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>
              {selectedAnswer === currentQ.correct ? '🎉' : timeLeft === 0 ? '⏰' : '❌'}
            </div>
            <p className="text-lg" style={{ color: 'var(--white)' }}>
              {selectedAnswer === currentQ.correct ? 
                `Excellent! Well done! ${streak > 1 ? `🔥 ${streak} streak!` : ''}` : 
                timeLeft === 0 ? 
                'Time\'s up! ⏰' : 
                `Oops! The correct answer was: ${currentQ.options[currentQ.correct]}`
              }
            </p>
            {currentQ.hint && hints < 3 && (
              <p className="text-sm" style={{ color: 'var(--white)', opacity: 0.8, marginTop: '10px' }}>
                💡 Hint: {currentQ.hint}
              </p>
            )}
          </div>
        )}

        <div className="flex-center">
          <button 
            onClick={nextQuestion}
            disabled={!showResult && currentQ.type === 'multiple-choice'}
            className="btn btn-primary btn-lg"
            style={{ minWidth: '200px' }}
          >
            {currentQuestion < questions.length - 1 ? 'Next Question →' : 'Finish Quiz'} ✨
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
