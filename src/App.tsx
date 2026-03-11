/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Timer, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Lightbulb,
  Gamepad2,
  Sparkles
} from 'lucide-react';

// Word list with hints and difficulty
const WORD_LIST = [
  { word: 'APPLE', hint: 'A common red or green fruit', difficulty: 'easy' },
  { word: 'BANANA', hint: 'A long yellow fruit', difficulty: 'easy' },
  { word: 'CHERRY', hint: 'A small round red fruit', difficulty: 'easy' },
  { word: 'DOG', hint: 'Man\'s best friend', difficulty: 'easy' },
  { word: 'CAT', hint: 'A small domesticated carnivorous mammal', difficulty: 'easy' },
  { word: 'SUN', hint: 'The star at the center of our solar system', difficulty: 'easy' },
  { word: 'MOON', hint: 'Earth\'s only natural satellite', difficulty: 'easy' },
  { word: 'STAR', hint: 'A luminous ball of gas in space', difficulty: 'easy' },
  { word: 'ORANGE', hint: 'A citrus fruit and a color', difficulty: 'medium' },
  { word: 'GRAPE', hint: 'A small green or purple fruit used for wine', difficulty: 'medium' },
  { word: 'MELON', hint: 'A large fleshy fruit with many seeds', difficulty: 'medium' },
  { word: 'HOUSE', hint: 'A building for human habitation', difficulty: 'medium' },
  { word: 'TABLE', hint: 'Furniture with a flat top and legs', difficulty: 'medium' },
  { word: 'CHAIR', hint: 'A seat for one person', difficulty: 'medium' },
  { word: 'WINDOW', hint: 'An opening in a wall for light or air', difficulty: 'medium' },
  { word: 'ELEPHANT', hint: 'A very large animal with a trunk', difficulty: 'hard' },
  { word: 'GIRAFFE', hint: 'An animal with a very long neck', difficulty: 'hard' },
  { word: 'KANGAROO', hint: 'A hopping animal from Australia', difficulty: 'hard' },
  { word: 'COMPUTER', hint: 'An electronic device for processing data', difficulty: 'hard' },
  { word: 'KEYBOARD', hint: 'A set of keys for typing', difficulty: 'hard' },
  { word: 'MONITOR', hint: 'A screen used to display output', difficulty: 'hard' },
  { word: 'UNIVERSE', hint: 'All of space and time', difficulty: 'hard' },
  { word: 'MOUNTAIN', hint: 'A large natural elevation of the earth', difficulty: 'hard' },
  { word: 'RAINBOW', hint: 'A multi-colored arc in the sky', difficulty: 'medium' },
];

const INITIAL_TIME = 30;

export default function App() {
  const [currentWordObj, setCurrentWordObj] = useState(WORD_LIST[0]);
  const [scrambledWord, setScrambledWord] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost' | 'idle'>('idle');
  const [message, setMessage] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [highScore, setHighScore] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const scramble = (word: string) => {
    const arr = word.split('');
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // If it's the same as the original, scramble again
    if (arr.join('') === word) return scramble(word);
    return arr.join('');
  };

  const nextWord = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * WORD_LIST.length);
    const newWordObj = WORD_LIST[randomIndex];
    setCurrentWordObj(newWordObj);
    setScrambledWord(scramble(newWordObj.word));
    setUserInput('');
    setTimeLeft(INITIAL_TIME);
    setGameState('playing');
    setMessage('');
    setShowHint(false);
  }, []);

  const startGame = () => {
    setScore(0);
    nextWord();
  };

  const checkAnswer = () => {
    if (gameState !== 'playing') return;

    if (userInput.toUpperCase() === currentWordObj.word) {
      setScore(prev => prev + 10);
      setGameState('won');
      setMessage('Correct! Well done! 🎉');
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      setMessage('Wrong answer! Try again. ❌');
      setUserInput('');
    }
  };

  const handleRestart = () => {
    startGame();
  };

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('lost');
      setMessage(`Time's up! The word was ${currentWordObj.word}`);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, timeLeft, currentWordObj.word]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border-4 border-white/20"
      >
        {/* Header */}
        <div className="bg-white p-6 border-b border-purple-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-purple-100 p-2 rounded-xl">
              <Gamepad2 className="w-6 h-6 text-purple-600" />
            </div>
            <h1 className="text-2xl font-black text-purple-900 tracking-tight">WORD SCRAMBLE</h1>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">High Score</span>
            <span className="text-xl font-black text-purple-600">{highScore}</span>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 gap-px bg-purple-100">
          <div className="bg-white p-4 flex items-center justify-center gap-3">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Score</span>
              <span className="text-lg font-black text-gray-800">{score}</span>
            </div>
          </div>
          <div className="bg-white p-4 flex items-center justify-center gap-3">
            <Timer className={`w-5 h-5 ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-blue-500'}`} />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Time Left</span>
              <span className={`text-lg font-black ${timeLeft <= 10 ? 'text-red-600' : 'text-gray-800'}`}>
                {timeLeft}s
              </span>
            </div>
          </div>
        </div>

        {/* Game Area */}
        <div className="p-8 flex flex-col items-center gap-8">
          {gameState === 'idle' ? (
            <div className="text-center py-12 space-y-6">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-block"
              >
                <Sparkles className="w-16 h-16 text-purple-500" />
              </motion.div>
              <h2 className="text-3xl font-black text-gray-800">Ready to Play?</h2>
              <p className="text-gray-500 font-medium">Unscramble as many words as you can!</p>
              <button 
                onClick={startGame}
                className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black text-xl shadow-lg shadow-purple-200 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                START GAME
              </button>
            </div>
          ) : (
            <>
              {/* Scrambled Word Display */}
              <div className="w-full text-center space-y-2">
                <div className="flex flex-wrap justify-center gap-2">
                  {scrambledWord.split('').map((char, idx) => (
                    <motion.div
                      key={`${char}-${idx}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.05, type: 'spring' }}
                      className="w-12 h-12 bg-purple-100 border-b-4 border-purple-300 rounded-xl flex items-center justify-center text-2xl font-black text-purple-700 shadow-sm"
                    >
                      {char}
                    </motion.div>
                  ))}
                </div>
                <div className="pt-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    currentWordObj.difficulty === 'easy' ? 'bg-green-100 text-green-600' :
                    currentWordObj.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {currentWordObj.difficulty}
                  </span>
                </div>
              </div>

              {/* Input Area */}
              <div className="w-full space-y-4">
                <div className="relative">
                  <input 
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                    placeholder="Type your answer..."
                    disabled={gameState !== 'playing'}
                    className="w-full p-4 pr-12 bg-gray-50 border-2 border-gray-100 rounded-2xl text-center text-xl font-bold text-gray-800 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/10 transition-all placeholder:text-gray-300"
                  />
                  {gameState === 'won' && <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 w-6 h-6" />}
                  {gameState === 'lost' && <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 w-6 h-6" />}
                </div>

                <AnimatePresence mode="wait">
                  {message && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`text-center font-bold ${gameState === 'won' ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {message}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-2 gap-3">
                  {gameState === 'playing' ? (
                    <>
                      <button 
                        onClick={checkAnswer}
                        className="py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black shadow-lg shadow-purple-200 transition-all active:scale-95"
                      >
                        CHECK
                      </button>
                      <button 
                        onClick={nextWord}
                        className="py-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-2xl font-black transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                        SKIP <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={nextWord}
                      className="col-span-2 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black shadow-lg shadow-purple-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      NEXT WORD <ArrowRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Hint Section */}
              <div className="w-full pt-4 border-t border-gray-100">
                {showHint ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 flex items-start gap-3"
                  >
                    <Lightbulb className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-yellow-800 italic">
                      "{currentWordObj.hint}"
                    </p>
                  </motion.div>
                ) : (
                  <button 
                    onClick={() => setShowHint(true)}
                    disabled={gameState !== 'playing'}
                    className="w-full text-gray-400 hover:text-purple-500 text-sm font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                  >
                    <Lightbulb className="w-4 h-4" /> Need a hint?
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 flex justify-center">
          <button 
            onClick={handleRestart}
            className="text-gray-400 hover:text-gray-600 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> Restart Game
          </button>
        </div>
      </motion.div>
    </div>
  );
}

