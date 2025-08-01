import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const Games = () => {
  const { language } = useParams();
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameState, setGameState] = useState({});
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [combo, setCombo] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  // Enhanced word data with more variety for all languages
  const gameWords = {
    hindi: [
      { word: "सूर्य", meaning: "Sun", category: "nature", difficulty: "easy" },
      { word: "चाँद", meaning: "Moon", category: "nature", difficulty: "easy" },
      { word: "पानी", meaning: "Water", category: "nature", difficulty: "easy" },
      { word: "आग", meaning: "Fire", category: "nature", difficulty: "easy" },
      { word: "गुलाब", meaning: "Rose", category: "flowers", difficulty: "medium" },
      { word: "कमल", meaning: "Lotus", category: "flowers", difficulty: "medium" },
      { word: "लाल", meaning: "Red", category: "colors", difficulty: "easy" },
      { word: "नीला", meaning: "Blue", category: "colors", difficulty: "easy" },
      { word: "हाथी", meaning: "Elephant", category: "animals", difficulty: "medium" },
      { word: "शेर", meaning: "Lion", category: "animals", difficulty: "medium" },
      { word: "पुस्तक", meaning: "Book", category: "objects", difficulty: "medium" },
      { word: "घर", meaning: "House", category: "objects", difficulty: "easy" },
      { word: "दोस्त", meaning: "Friend", category: "people", difficulty: "easy" },
      { word: "खुशी", meaning: "Happiness", category: "emotions", difficulty: "hard" },
      { word: "प्रेम", meaning: "Love", category: "emotions", difficulty: "hard" }
    ],
    gujarati: [
      { word: "સૂર્ય", meaning: "Sun", category: "nature", difficulty: "easy" },
      { word: "ચંદ્ર", meaning: "Moon", category: "nature", difficulty: "easy" },
      { word: "પાણી", meaning: "Water", category: "nature", difficulty: "easy" },
      { word: "આગ", meaning: "Fire", category: "nature", difficulty: "easy" },
      { word: "ગુલાબ", meaning: "Rose", category: "flowers", difficulty: "medium" },
      { word: "કમળ", meaning: "Lotus", category: "flowers", difficulty: "medium" },
      { word: "લાલ", meaning: "Red", category: "colors", difficulty: "easy" },
      { word: "નીલું", meaning: "Blue", category: "colors", difficulty: "easy" },
      { word: "હાથી", meaning: "Elephant", category: "animals", difficulty: "medium" },
      { word: "સિંહ", meaning: "Lion", category: "animals", difficulty: "medium" },
      { word: "પુસ્તક", meaning: "Book", category: "objects", difficulty: "medium" },
      { word: "ઘર", meaning: "House", category: "objects", difficulty: "easy" },
      { word: "મિત્ર", meaning: "Friend", category: "people", difficulty: "easy" },
      { word: "ખુશી", meaning: "Happiness", category: "emotions", difficulty: "hard" },
      { word: "પ્રેમ", meaning: "Love", category: "emotions", difficulty: "hard" }
    ],
    punjabi: [
      { word: "ਸੂਰਜ", meaning: "Sun", category: "nature", difficulty: "easy" },
      { word: "ਚੰਦ", meaning: "Moon", category: "nature", difficulty: "easy" },
      { word: "ਪਾਣੀ", meaning: "Water", category: "nature", difficulty: "easy" },
      { word: "ਅੱਗ", meaning: "Fire", category: "nature", difficulty: "easy" },
      { word: "ਗੁਲਾਬ", meaning: "Rose", category: "flowers", difficulty: "medium" },
      { word: "ਕਮਲ", meaning: "Lotus", category: "flowers", difficulty: "medium" },
      { word: "ਲਾਲ", meaning: "Red", category: "colors", difficulty: "easy" },
      { word: "ਨੀਲਾ", meaning: "Blue", category: "colors", difficulty: "easy" },
      { word: "ਹਾਥੀ", meaning: "Elephant", category: "animals", difficulty: "medium" },
      { word: "ਸ਼ੇਰ", meaning: "Lion", category: "animals", difficulty: "medium" },
      { word: "ਕਿਤਾਬ", meaning: "Book", category: "objects", difficulty: "medium" },
      { word: "ਘਰ", meaning: "House", category: "objects", difficulty: "easy" },
      { word: "ਦੋਸਤ", meaning: "Friend", category: "people", difficulty: "easy" },
      { word: "ਖੁਸ਼ੀ", meaning: "Happiness", category: "emotions", difficulty: "hard" },
      { word: "ਪਿਆਰ", meaning: "Love", category: "emotions", difficulty: "hard" }
    ],
    odia: [
      { word: "ସୂର୍ଯ୍ୟ", meaning: "Sun", category: "nature", difficulty: "easy" },
      { word: "ଚନ୍ଦ୍ର", meaning: "Moon", category: "nature", difficulty: "easy" },
      { word: "ପାଣି", meaning: "Water", category: "nature", difficulty: "easy" },
      { word: "ଅଗ୍ନି", meaning: "Fire", category: "nature", difficulty: "easy" },
      { word: "ଗୋଲାପ", meaning: "Rose", category: "flowers", difficulty: "medium" },
      { word: "କମଳ", meaning: "Lotus", category: "flowers", difficulty: "medium" },
      { word: "ଲାଲ", meaning: "Red", category: "colors", difficulty: "easy" },
      { word: "ନୀଳ", meaning: "Blue", category: "colors", difficulty: "easy" },
      { word: "ହାତୀ", meaning: "Elephant", category: "animals", difficulty: "medium" },
      { word: "ସିଂହ", meaning: "Lion", category: "animals", difficulty: "medium" },
      { word: "ବହି", meaning: "Book", category: "objects", difficulty: "medium" },
      { word: "ଘର", meaning: "House", category: "objects", difficulty: "easy" },
      { word: "ବନ୍ଧୁ", meaning: "Friend", category: "people", difficulty: "easy" },
      { word: "ଖୁସି", meaning: "Happiness", category: "emotions", difficulty: "hard" },
      { word: "ପ୍ରେମ", meaning: "Love", category: "emotions", difficulty: "hard" }
    ]
  };

  const words = gameWords[language] || gameWords.hindi;

  // Enhanced timer with combo system
  useEffect(() => {
    let interval;
    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
      if (score > bestScore) {
        setBestScore(score);
        localStorage.setItem(`${language}-best-score`, score.toString());
      }
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeLeft, score, bestScore, language]);

  // Load best score on component mount
  useEffect(() => {
    const savedBestScore = localStorage.getItem(`${language}-best-score`);
    if (savedBestScore) {
      setBestScore(parseInt(savedBestScore));
    }
  }, [language]);

  // Enhanced Game 1: Word Matching Race with combos
  const WordMatchingGame = () => {
    const [currentWords, setCurrentWords] = useState([]);
    const [selectedWord, setSelectedWord] = useState(null);
    const [selectedMeaning, setSelectedMeaning] = useState(null);
    const [matches, setMatches] = useState([]);
    const [particles, setParticles] = useState([]);

    useEffect(() => {
      if (isPlaying) {
        const shuffledWords = [...words].sort(() => Math.random() - 0.5).slice(0, 6);
        setCurrentWords(shuffledWords);
        setMatches([]);
      }
    }, [isPlaying]);

    const createParticles = (x, y) => {
      const newParticles = [...Array(5)].map((_, i) => ({
        id: Date.now() + i,
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
      }));
      setParticles(prev => [...prev, ...newParticles]);
      setTimeout(() => {
        setParticles(prev => prev.filter(p => !newParticles.includes(p)));
      }, 1000);
    };

    const handleWordClick = (word, index) => {
      if (matches.includes(index)) return;
      setSelectedWord({ word, index });
    };

    const handleMeaningClick = (meaning, index, event) => {
      if (matches.includes(index)) return;
      setSelectedMeaning({ meaning, index });
      
      if (selectedWord && selectedWord.word.meaning === meaning) {
        setMatches(prev => [...prev, selectedWord.index, index]);
        const points = 10 + (combo * 2);
        setScore(prev => prev + points);
        setCombo(prev => prev + 1);
        setSelectedWord(null);
        setSelectedMeaning(null);
        
        // Create celebration particles
        const rect = event.target.getBoundingClientRect();
        createParticles(rect.left + rect.width/2, rect.top + rect.height/2);
        
        // Generate new words when all matched
        if (matches.length + 2 >= currentWords.length * 2) {
          setTimeout(() => {
            const newShuffledWords = [...words].sort(() => Math.random() - 0.5).slice(0, 6);
            setCurrentWords(newShuffledWords);
            setMatches([]);
          }, 1000);
        }
      } else if (selectedWord) {
        setCombo(0);
        setTimeout(() => {
          setSelectedWord(null);
          setSelectedMeaning(null);
        }, 1000);
      }
    };

    return (
      <div style={{ position: 'relative' }}>
        {/* Floating particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            style={{
              position: 'absolute',
              left: particle.x,
              top: particle.y,
              width: '8px',
              height: '8px',
              background: 'var(--primary-orange)',
              borderRadius: '50%',
              pointerEvents: 'none',
              animation: 'particleFade 1s ease-out forwards',
              transform: `translate(${particle.vx * 20}px, ${particle.vy * 20}px)`,
              zIndex: 1000
            }}
          />
        ))}
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div>
            <h3 className="text-center" style={{ 
              marginBottom: '20px',
              color: 'var(--white)',
              fontWeight: '600'
            }}>
              Match the Words:
            </h3>
            <div style={{ display: 'grid', gap: '12px' }}>
              {currentWords.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleWordClick(item, index)}
                  className={`quiz-option ${selectedWord?.index === index ? 'selected' : ''} ${matches.includes(index) ? 'correct' : ''}`}
                  disabled={matches.includes(index)}
                  style={{ 
                    padding: '18px', 
                    fontSize: '1.2rem',
                    background: matches.includes(index) 
                      ? 'var(--gradient-success)'
                      : selectedWord?.index === index
                      ? 'rgba(255, 107, 53, 0.3)'
                      : 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: 'var(--white)',
                    fontWeight: '600',
                    transition: 'all var(--transition-bounce)'
                  }}
                >
                  {item.word}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-center" style={{ 
              marginBottom: '20px',
              color: 'var(--white)',
              fontWeight: '600'
            }}>
              With Meanings:
            </h3>
            <div style={{ display: 'grid', gap: '12px' }}>
              {currentWords.map((item, index) => (
                <button
                  key={index}
                  onClick={(e) => handleMeaningClick(item.meaning, index, e)}
                  className={`quiz-option ${selectedMeaning?.index === index ? 'selected' : ''} ${matches.includes(index) ? 'correct' : ''}`}
                  disabled={matches.includes(index)}
                  style={{ 
                    padding: '18px', 
                    fontSize: '1.2rem',
                    background: matches.includes(index) 
                      ? 'var(--gradient-success)'
                      : selectedMeaning?.index === index
                      ? 'rgba(255, 107, 53, 0.3)'
                      : 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: 'var(--white)',
                    fontWeight: '600',
                    transition: 'all var(--transition-bounce)'
                  }}
                >
                  {item.meaning}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {combo > 1 && (
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--gradient-warning)',
            color: 'var(--white)',
            padding: '10px 20px',
            borderRadius: 'var(--radius-md)',
            fontWeight: '700',
            animation: 'pulse 0.5s ease-out',
            zIndex: 100
          }}>
            🔥 {combo}x Combo!
          </div>
        )}
      </div>
    );
  };

  // Enhanced Game 2: Memory Cards with better animations
  const MemoryGame = () => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);

    useEffect(() => {
      if (isPlaying) {
        const gameCards = words.slice(0, 6).flatMap((word, index) => [
          { id: index * 2, content: word.word, type: 'word', matchId: index },
          { id: index * 2 + 1, content: word.meaning, type: 'meaning', matchId: index }
        ]);
        setCards(gameCards.sort(() => Math.random() - 0.5));
        setFlippedCards([]);
        setMatchedCards([]);
      }
    }, [isPlaying]);

    const handleCardClick = (card) => {
      if (flippedCards.length < 2 && !flippedCards.includes(card.id) && !matchedCards.includes(card.id)) {
        const newFlipped = [...flippedCards, card.id];
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
          const [first, second] = newFlipped.map(id => cards.find(c => c.id === id));
          if (first.matchId === second.matchId) {
            setMatchedCards(prev => [...prev, first.id, second.id]);
            const points = 15 + (combo * 3);
            setScore(prev => prev + points);
            setCombo(prev => prev + 1);
          } else {
            setCombo(0);
          }
          setTimeout(() => setFlippedCards([]), 1000);
        }
      }
    };

    return (
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '15px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card)}
            style={{
              width: '120px',
              height: '80px',
              backgroundColor: flippedCards.includes(card.id) || matchedCards.includes(card.id) 
                ? (card.type === 'word' ? 'var(--primary-orange)' : 'var(--primary-green)')
                : 'rgba(255, 255, 255, 0.15)',
              color: flippedCards.includes(card.id) || matchedCards.includes(card.id) ? 'white' : 'transparent',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '600',
              transition: 'all var(--transition-bounce)',
              textAlign: 'center',
              padding: '5px',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              transform: flippedCards.includes(card.id) || matchedCards.includes(card.id) 
                ? 'rotateY(180deg) scale(1.05)' : 'rotateY(0deg) scale(1)',
              boxShadow: flippedCards.includes(card.id) || matchedCards.includes(card.id) 
                ? 'var(--shadow-xl)' : 'var(--shadow-md)'
            }}
          >
            {(flippedCards.includes(card.id) || matchedCards.includes(card.id)) ? card.content : '?'}
          </div>
        ))}
      </div>
    );
  };

  // Enhanced Game 3: Speed Translation with power-ups
  const SpeedTranslationGame = () => {
    const [currentWord, setCurrentWord] = useState(null);
    const [options, setOptions] = useState([]);
    const [answered, setAnswered] = useState(false);
    const [powerUps, setPowerUps] = useState({ skip: 2, slowTime: 1 });

    useEffect(() => {
      if (isPlaying && !answered) {
        const word = words[Math.floor(Math.random() * words.length)];
        const wrongOptions = words.filter(w => w !== word).slice(0, 3);
        const allOptions = [word, ...wrongOptions].sort(() => Math.random() - 0.5);
        
        setCurrentWord(word);
        setOptions(allOptions);
      }
    }, [isPlaying, answered]);

    const handleAnswer = (selectedWord) => {
      setAnswered(true);
      if (selectedWord.meaning === currentWord.meaning) {
        const points = currentWord.difficulty === 'hard' ? 8 : currentWord.difficulty === 'medium' ? 5 : 3;
        setScore(prev => prev + points + (combo * 2));
        setCombo(prev => prev + 1);
      } else {
        setCombo(0);
      }
      setTimeout(() => setAnswered(false), 800);
    };

    const useSkip = () => {
      if (powerUps.skip > 0) {
        setPowerUps(prev => ({ ...prev, skip: prev.skip - 1 }));
        setAnswered(false);
      }
    };

    if (!currentWord) return <div>Loading...</div>;

    return (
      <div className="text-center" style={{ position: 'relative' }}>
        {/* Power-ups */}
        <div style={{ 
          position: 'absolute',
          top: '-60px',
          right: '0',
          display: 'flex',
          gap: '10px'
        }}>
          <button 
            onClick={useSkip}
            disabled={powerUps.skip === 0}
            className="btn btn-sm"
            style={{
              background: powerUps.skip > 0 ? 'var(--gradient-warning)' : 'rgba(255, 255, 255, 0.1)',
              color: 'var(--white)',
              fontSize: '0.8rem'
            }}
          >
            ⏭️ Skip ({powerUps.skip})
          </button>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <div style={{ 
            fontSize: '4rem', 
            marginBottom: '15px',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
            animation: 'float 2s ease-in-out infinite'
          }}>
            💭
          </div>
          <h2 className="heading-lg" style={{ 
            color: 'var(--white)', 
            marginBottom: '10px',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {currentWord.word}
          </h2>
          <p className="text-lg" style={{ 
            color: 'var(--white)', 
            opacity: 0.8,
            marginBottom: '10px'
          }}>
            What does this mean?
          </p>
          <div style={{
            background: `var(--gradient-${currentWord.difficulty === 'hard' ? 'warning' : currentWord.difficulty === 'medium' ? 'accent' : 'success'})`,
            color: 'var(--white)',
            padding: '5px 15px',
            borderRadius: 'var(--radius-sm)',
            display: 'inline-block',
            fontSize: '0.9rem',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            {currentWord.difficulty || 'medium'}
          </div>
        </div>
        <div style={{ display: 'grid', gap: '15px', maxWidth: '400px', margin: '0 auto' }}>
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={answered}
              className={`quiz-option ${answered ? (option.meaning === currentWord.meaning ? 'correct' : 'incorrect') : ''}`}
              style={{ 
                padding: '18px', 
                fontSize: '1.1rem',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'var(--white)',
                fontWeight: '600',
                transition: 'all var(--transition-bounce)'
              }}
            >
              {option.meaning}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // Enhanced games array
  const games = [
    {
      id: 'word-match',
      title: 'Word Matching Race',
      description: 'Match words with meanings for combo points!',
      icon: '🎯',
      component: WordMatchingGame,
      difficulty: 'Easy'
    },
    {
      id: 'memory',
      title: 'Memory Challenge',
      description: 'Flip cards and match pairs with style!',
      icon: '🧠',
      component: MemoryGame,
      difficulty: 'Medium'
    },
    {
      id: 'speed-translation',
      title: 'Speed Translation',
      description: 'Quick translations with power-ups!',
      icon: '⚡',
      component: SpeedTranslationGame,
      difficulty: 'Hard'
    }
  ];

  const startGame = (game) => {
    setSelectedGame(game);
    setScore(0);
    setCombo(0);
    setTimeLeft(60);
    setIsPlaying(true);
    setGameState({});
  };

  const stopGame = () => {
    setIsPlaying(false);
    setSelectedGame(null);
    setCombo(0);
    setTimeLeft(60);
  };

  if (selectedGame) {
    const GameComponent = selectedGame.component;
    
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'var(--gradient-success)',
        padding: '20px'
      }}>
        {/* Enhanced Game Header */}
        <div className="card" style={{ 
          marginBottom: '30px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div className="flex-between">
            <button onClick={stopGame} className="btn btn-outline" style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              color: 'var(--white)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              ← Back to Games
            </button>
            <h2 className="heading-sm" style={{ color: 'var(--white)' }}>
              {selectedGame.icon} {selectedGame.title}
            </h2>
            <div className="flex" style={{ gap: '25px', alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--white)', fontWeight: '600', opacity: 0.9 }}>Score</div>
                <div className="heading-sm" style={{ color: 'var(--white)' }}>{score}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--white)', fontWeight: '600', opacity: 0.9 }}>Time</div>
                <div className="heading-sm" style={{ 
                  color: timeLeft <= 10 ? 'var(--error)' : 'var(--white)',
                  animation: timeLeft <= 10 ? 'pulse 1s infinite' : 'none'
                }}>{timeLeft}s</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--white)', fontWeight: '600', opacity: 0.9 }}>Best</div>
                <div className="heading-sm" style={{ color: 'var(--white)' }}>{bestScore}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Game Area */}
        <div className="container">
          <div className="card card-lg" style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(25px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            {isPlaying ? (
              <GameComponent />
            ) : (
              <div className="text-center">
                <div style={{ 
                  fontSize: '5rem', 
                  marginBottom: '25px',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
                }}>
                  {score > bestScore ? '🏆' : score > 0 ? '🎉' : '🎮'}
                </div>
                <h2 className="heading-lg" style={{ 
                  marginBottom: '20px',
                  color: 'var(--white)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  {score > 0 ? 'Game Over!' : 'Ready to Play?'}
                </h2>
                {score > 0 && (
                  <>
                    <p className="text-lg" style={{ 
                      marginBottom: '15px',
                      color: 'var(--white)',
                      fontWeight: '600'
                    }}>
                      Final Score: {score}
                    </p>
                    {score > bestScore && (
                      <p style={{ 
                        color: 'var(--warning)', 
                        fontWeight: '700',
                        marginBottom: '20px',
                        animation: 'textShimmer 2s ease-in-out infinite'
                      }}>
                        🎉 New Best Score! 🎉
                      </p>
                    )}
                  </>
                )}
                <button 
                  onClick={() => startGame(selectedGame)} 
                  className="btn btn-primary btn-lg"
                  style={{ minWidth: '200px' }}
                >
                  {score > 0 ? '🔄 Play Again' : '🚀 Start Game'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-warning)',
      padding: '20px'
    }}>
      {/* Enhanced Navigation */}
      <nav className="card" style={{ 
        marginBottom: '30px',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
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
            🎮 {language} Game Zone
          </h2>
          <Link to={`/quiz/${language}`} style={{ 
            textDecoration: 'none', 
            color: 'var(--white)',
            transition: 'all var(--transition-normal)',
            padding: '8px 16px',
            borderRadius: 'var(--radius-sm)'
          }}>
            🧠 Take Quiz
          </Link>
        </div>
      </nav>

      <div className="container">
        {/* Enhanced Hero Section */}
        <div className="text-center" style={{ marginBottom: '50px' }}>
          <h1 className="heading-lg" style={{ 
            color: 'var(--white)', 
            marginBottom: '15px',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)',
            animation: 'textShimmer 3s ease-in-out infinite'
          }}>
            Game Zone Activated! 🚀
          </h1>
          <p className="text-lg" style={{ 
            color: 'var(--white)', 
            opacity: 0.95,
            maxWidth: '600px',
            margin: '0 auto',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Challenge yourself with fun games and compete for the highest scores in {language}!
          </p>
          {bestScore > 0 && (
            <div className="card" style={{
              maxWidth: '300px',
              margin: '20px auto 0',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(15px)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🏆</div>
              <div style={{ color: 'var(--white)', fontWeight: '600' }}>
                Your Best Score: {bestScore}
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Games Grid */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '25px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {games.map((game, index) => (
            <div 
              key={game.id} 
              className="card"
              style={{
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all var(--transition-bounce)',
                animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`,
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(25px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.03)';
                e.currentTarget.style.boxShadow = 'var(--shadow-2xl)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onClick={() => startGame(game)}
            >
              <div style={{ 
                fontSize: '5rem', 
                marginBottom: '20px',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
                animation: 'float 3s ease-in-out infinite',
                animationDelay: `${index * 0.5}s`
              }}>
                {game.icon}
              </div>
              <h3 className="heading-sm" style={{ 
                marginBottom: '15px', 
                color: 'var(--white)',
                fontWeight: '700'
              }}>
                {game.title}
              </h3>
              <div style={{
                background: `var(--gradient-${game.difficulty === 'Hard' ? 'warning' : game.difficulty === 'Medium' ? 'accent' : 'success'})`,
                color: 'var(--white)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-sm)',
                display: 'inline-block',
                fontSize: '0.8rem',
                fontWeight: '600',
                marginBottom: '15px',
                textTransform: 'uppercase'
              }}>
                {game.difficulty}
              </div>
              <p className="text-base" style={{ 
                color: 'var(--white)', 
                opacity: 0.9,
                marginBottom: '30px',
                lineHeight: '1.5'
              }}>
                {game.description}
              </p>
              <button className="btn btn-primary" style={{ 
                width: '100%',
                fontWeight: '600',
                fontSize: '1.1rem'
              }}>
                🎮 Play Now!
              </button>
            </div>
          ))}
        </div>

        {/* Enhanced Features Section */}
        <div className="card" style={{ 
          marginTop: '50px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 className="heading-sm text-center" style={{ 
            marginBottom: '30px', 
            color: 'var(--white)',
            fontWeight: '700'
          }}>
            🚀 Enhanced Game Features
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '25px',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🔥</div>
              <h4 style={{ marginBottom: '10px', color: 'var(--white)', fontWeight: '600' }}>Combo System</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--white)', opacity: 0.8 }}>
                Chain correct answers for bonus points and epic combos!
              </p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>⚡</div>
              <h4 style={{ marginBottom: '10px', color: 'var(--white)', fontWeight: '600' }}>Power-ups</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--white)', opacity: 0.8 }}>
                Use special abilities to boost your score and performance
              </p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🏆</div>
              <h4 style={{ marginBottom: '10px', color: 'var(--white)', fontWeight: '600' }}>Best Scores</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--white)', opacity: 0.8 }}>
                Track your personal records and aim for new highs
              </p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>✨</div>
              <h4 style={{ marginBottom: '10px', color: 'var(--white)', fontWeight: '600' }}>Visual Effects</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--white)', opacity: 0.8 }}>
                Enjoy satisfying animations and particle effects
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes particleFade {
          to {
            opacity: 0;
            transform: scale(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Games;
