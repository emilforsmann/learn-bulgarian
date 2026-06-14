import React, { useState, useCallback } from 'react';

const ALPHABET_DATA = [
  {
    id: 1,
    title: "Level 1: Identical Twins",
    description: "These letters look and sound almost exactly like their English counterparts.",
    color: "from-emerald-400 to-teal-500",
    letters: [
      { cyr: 'А', lat: 'A', sound: '"a" as in father', bgWord: 'Атом', enWord: 'Atom' },
      { cyr: 'М', lat: 'M', sound: '"m" as in map', bgWord: 'Мама', enWord: 'Mother' },
      { cyr: 'Т', lat: 'T', sound: '"t" as in top', bgWord: 'Топка', enWord: 'Ball' },
      { cyr: 'О', lat: 'O', sound: '"o" as in boy', bgWord: 'Око', enWord: 'Eye' },
      { cyr: 'К', lat: 'K', sound: '"k" as in kite', bgWord: 'Котка', enWord: 'Cat' },
      { cyr: 'Е', lat: 'E', sound: '"e" as in pet', bgWord: 'Езеро', enWord: 'Lake' },
    ]
  },
  {
    id: 2,
    title: "Level 2: False Friends",
    description: "Warning! These look like English letters but make completely different sounds.",
    color: "from-rose-400 to-red-500",
    letters: [
      { cyr: 'В', lat: 'V', sound: '"v" as in van', bgWord: 'Вода', enWord: 'Water' },
      { cyr: 'Р', lat: 'R', sound: 'Rolled "r" as in rat', bgWord: 'Риба', enWord: 'Fish' },
      { cyr: 'Н', lat: 'N', sound: '"n" as in net', bgWord: 'Нос', enWord: 'Nose' },
      { cyr: 'С', lat: 'S', sound: '"s" as in sun', bgWord: 'Сок', enWord: 'Juice' },
      { cyr: 'Х', lat: 'H', sound: '"h" as in hat (guttural)', bgWord: 'Хляб', enWord: 'Bread' },
      { cyr: 'У', lat: 'U', sound: '"oo" as in boot', bgWord: 'Ухо', enWord: 'Ear' },
    ]
  },
  {
    id: 3,
    title: "Level 3: The Newcomers",
    description: "These letters have shapes you might not recognize, but familiar sounds.",
    color: "from-blue-400 to-indigo-500",
    letters: [
      { cyr: 'Б', lat: 'B', sound: '"b" as in bat', bgWord: 'Баба', enWord: 'Grandma' },
      { cyr: 'Г', lat: 'G', sound: '"g" as in go', bgWord: 'Град', enWord: 'City' },
      { cyr: 'Д', lat: 'D', sound: '"d" as in dog', bgWord: 'Дом', enWord: 'Home' },
      { cyr: 'З', lat: 'Z', sound: '"z" as in zoo', bgWord: 'Зима', enWord: 'Winter' },
      { cyr: 'И', lat: 'I', sound: '"ee" as in see', bgWord: 'Име', enWord: 'Name' },
      { cyr: 'Л', lat: 'L', sound: '"l" as in lamp', bgWord: 'Лято', enWord: 'Summer' },
      { cyr: 'П', lat: 'P', sound: '"p" as in park', bgWord: 'Път', enWord: 'Road' },
      { cyr: 'Ф', lat: 'F', sound: '"f" as in fact', bgWord: 'Филм', enWord: 'Film' },
      { cyr: 'Ц', lat: 'TS', sound: '"ts" as in cats', bgWord: 'Цвете', enWord: 'Flower' },
      { cyr: 'Й', lat: 'Y', sound: '"y" as in yes', bgWord: 'Йогурт', enWord: 'Yogurt' },
    ]
  },
  {
    id: 4,
    title: "Level 4: The Specials",
    description: "Distinctly Slavic sounds. These are the final pieces of the puzzle!",
    color: "from-amber-400 to-orange-500",
    letters: [
      { cyr: 'Ж', lat: 'ZH', sound: '"s" as in measure', bgWord: 'Жаба', enWord: 'Frog' },
      { cyr: 'Ч', lat: 'CH', sound: '"ch" as in chair', bgWord: 'Чай', enWord: 'Tea' },
      { cyr: 'Ш', lat: 'SH', sound: '"sh" as in shoe', bgWord: 'Шапка', enWord: 'Hat' },
      { cyr: 'Щ', lat: 'SHT', sound: '"sht" (sh + t)', bgWord: 'Щит', enWord: 'Shield' },
      { cyr: 'Ю', lat: 'YU', sound: '"yu" as in you', bgWord: 'Ютия', enWord: 'Iron (tool)' },
      { cyr: 'Я', lat: 'YA', sound: '"ya" as in yard', bgWord: 'Ябълка', enWord: 'Apple' },
      { cyr: 'Ъ', lat: 'A', sound: '"u" as in but (schwa)', bgWord: 'Ъгъл', enWord: 'Angle' },
      { cyr: 'Ь', lat: '(Soft)', sound: 'Softens previous consonant', bgWord: 'Шофьор', enWord: 'Driver' },
    ]
  }
];

const StarIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

const VolumeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
  </svg>
);

const FlameIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-3.545 3.75 3.75 0 013.255 3.717z" clipRule="evenodd" />
  </svg>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [totalXP, setTotalXP] = useState(0);
  
  const [activeLevel, setActiveLevel] = useState(null);
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [floatingText, setFloatingText] = useState(null);

  const allLetters = ALPHABET_DATA.flatMap(level => level.letters);

  const speak = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'bg-BG';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const startLearning = (level) => {
    setActiveLevel(level);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setCurrentScreen('learn');
    setTimeout(() => speak(level.letters[0].cyr), 300);
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped) {
      const letter = activeLevel.letters[flashcardIndex];
      speak(`${letter.cyr}, ${letter.bgWord}`);
    }
  };

  const nextFlashcard = () => {
    if (flashcardIndex < activeLevel.letters.length - 1) {
      setFlashcardIndex(prev => prev + 1);
      setIsFlipped(false);
      setTimeout(() => speak(activeLevel.letters[flashcardIndex + 1].cyr), 300);
    } else {
      prepareQuiz(activeLevel);
    }
  };

  const prepareQuiz = (level) => {
    const questions = level.letters.map(letter => {
      const wrongAnswers = [];
      while (wrongAnswers.length < 3) {
        const randomLetter = allLetters[Math.floor(Math.random() * allLetters.length)];
        if (randomLetter.lat !== letter.lat && !wrongAnswers.includes(randomLetter.lat)) {
          wrongAnswers.push(randomLetter.lat);
        }
      }
      const options = [...wrongAnswers, letter.lat].sort(() => Math.random() - 0.5);
      return { questionLetter: letter.cyr, correctAnswer: letter.lat, options, sound: letter.sound };
    });

    setQuizQuestions(questions.sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    setStreak(0);
    setSelectedAnswer(null);
    setCurrentScreen('quiz');
  };

  const handleAnswer = (answer) => {
    if (selectedAnswer !== null) return; 
    
    setSelectedAnswer(answer);
    const correct = answer === quizQuestions[currentQuestionIndex].correctAnswer;
    
    if (correct) {
      const earnedXP = 10 + (streak * 2);
      setStreak(prev => prev + 1);
      setTotalXP(prev => prev + earnedXP);
      
      setFloatingText(`+${earnedXP} XP`);
      speak('Браво');
    } else {
      setStreak(0);
      setFloatingText('Combo Breaker!');
    }

    setTimeout(() => {
      setFloatingText(null);
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        const completionBonus = 50;
        setTotalXP(prev => prev + completionBonus);
        setCurrentScreen('summary');
        speak('Поздравления');
      }
    }, 1500);
  };

  const backToMenu = () => {
    setCurrentScreen('menu');
    setActiveLevel(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const renderTopBar = () => (
    <div className="w-full flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
      <button onClick={backToMenu} className="text-slate-400 hover:text-slate-700 font-bold flex items-center transition-colors">
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        {currentScreen === 'menu' ? 'Home' : 'Back'}
      </button>
      <div className="flex items-center gap-4">
        {streak >= 3 && currentScreen === 'quiz' && (
          <div className="flex items-center text-orange-500 font-black animate-bounce">
            <FlameIcon className="w-6 h-6 mr-1" />
            {streak} Streak!
          </div>
        )}
        <div className="flex items-center bg-amber-100 text-amber-600 px-4 py-2 rounded-xl font-black shadow-inner">
          <StarIcon className="w-5 h-5 mr-2" />
          {totalXP} XP
        </div>
      </div>
    </div>
  );

  const renderMenu = () => (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="text-center space-y-3">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
          Bulgarian Quest
        </h1>
        <p className="text-slate-500 font-medium text-lg">Master the Cyrillic alphabet and earn XP</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {ALPHABET_DATA.map((level, idx) => (
          <button
            key={level.id}
            onClick={() => startLearning(level)}
            className="text-left bg-white p-8 rounded-3xl shadow-sm border-2 border-slate-100 hover:shadow-xl hover:border-transparent hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden w-full focus:outline-none"
          >
            <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${level.color} rounded-full blur-3xl opacity-10 -mr-10 -mt-10 transition-opacity group-hover:opacity-30`}></div>
            <div className="relative z-10 flex justify-between items-start mb-4">
              <h2 className="text-2xl font-black text-slate-800">{level.title}</h2>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${level.color} text-white font-bold shadow-md`}>
                {idx + 1}
              </div>
            </div>
            <p className="text-slate-500 relative z-10 mb-6 min-h-[48px]">{level.description}</p>
            <div className="flex flex-wrap gap-2 relative z-10">
              {level.letters.map((l, i) => (
                <span key={i} className="inline-block bg-slate-50 border border-slate-200 text-slate-700 text-sm px-3 py-1.5 rounded-lg font-bold shadow-sm">
                  {l.cyr}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderLearn = () => {
    const currentLetter = activeLevel.letters[flashcardIndex];
    const progress = ((flashcardIndex) / activeLevel.letters.length) * 100;

    return (
      <div className="max-w-md mx-auto w-full animate-fade-in flex flex-col items-center pb-12">
        <div className="w-full flex justify-between items-center mb-4 text-slate-500 font-bold uppercase tracking-wider text-sm">
          <span>{activeLevel.title}</span>
          <span>{flashcardIndex + 1} / {activeLevel.letters.length}</span>
        </div>

        <div className="w-full bg-slate-200 h-3 rounded-full mb-8 overflow-hidden shadow-inner">
          <div className={`bg-gradient-to-r ${activeLevel.color} h-full transition-all duration-500 ease-out`} style={{ width: `${progress}%` }}></div>
        </div>

        <div 
          onClick={flipCard}
          className="w-full aspect-[4/5] relative cursor-pointer group perspective-1000 mb-8"
        >
          <div className={`w-full h-full absolute transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            {/* Front of card */}
            <div className="absolute w-full h-full bg-white rounded-[2.5rem] shadow-xl border-4 border-slate-50 flex flex-col items-center justify-center backface-hidden">
              <button 
                onClick={(e) => { e.stopPropagation(); speak(currentLetter.cyr); }}
                className="absolute top-6 right-6 p-3 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors focus:outline-none"
              >
                <VolumeIcon className="w-6 h-6" />
              </button>
              <span className="text-9xl font-black text-slate-800 mb-6 drop-shadow-md">{currentLetter.cyr}</span>
              <div className="px-6 py-2 bg-slate-100 rounded-full text-slate-500 font-bold uppercase tracking-wide text-sm animate-pulse">
                Tap to flip
              </div>
            </div>

            {/* Back of card */}
            <div className={`absolute w-full h-full rounded-[2.5rem] shadow-xl border-4 border-white flex flex-col items-center justify-center backface-hidden rotate-y-180 text-white p-8 text-center bg-gradient-to-br ${activeLevel.color}`}>
              <button 
                onClick={(e) => { e.stopPropagation(); speak(`${currentLetter.cyr}, ${currentLetter.bgWord}`); }}
                className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors backdrop-blur-sm focus:outline-none"
              >
                <VolumeIcon className="w-6 h-6" />
              </button>
              <span className="text-8xl font-black mb-2 drop-shadow-lg">{currentLetter.lat}</span>
              <span className="bg-black/20 px-4 py-2 rounded-xl text-white font-medium mb-8 backdrop-blur-sm">
                {currentLetter.sound}
              </span>
              <div className="bg-white/10 p-6 rounded-2xl w-full backdrop-blur-sm border border-white/20">
                <span className="block text-white/70 text-xs uppercase tracking-widest mb-2 font-bold">Vocabulary</span>
                <span className="text-3xl font-black block mb-1 drop-shadow-sm">{currentLetter.bgWord}</span>
                <span className="text-lg font-medium text-white/90">{currentLetter.enWord}</span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={nextFlashcard}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-black text-lg py-5 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 focus:outline-none"
        >
          {flashcardIndex < activeLevel.letters.length - 1 ? 'Next Letter' : 'Start Boss Quiz ⚔️'}
        </button>
      </div>
    );
  };

  const renderQuiz = () => {
    const question = quizQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;

    return (
      <div className="max-w-md mx-auto w-full animate-fade-in flex flex-col items-center relative pb-12">
        {floatingText && (
          <div className="absolute top-1/4 z-50 text-3xl font-black text-amber-500 floating-text drop-shadow-lg">
            {floatingText}
          </div>
        )}

        <div className="w-full bg-slate-200 h-3 rounded-full mb-8 overflow-hidden shadow-inner">
          <div className="bg-emerald-500 h-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="bg-white w-full py-16 rounded-[2.5rem] shadow-xl border-4 border-slate-50 flex flex-col items-center justify-center mb-8 relative">
          <button 
            onClick={() => speak(question.questionLetter)}
            className="absolute top-4 right-4 p-3 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors focus:outline-none"
          >
            <VolumeIcon className="w-5 h-5" />
          </button>
          <span className="text-slate-400 font-bold uppercase tracking-wider text-sm mb-4">Find the sound</span>
          <span className="text-9xl font-black text-slate-800 drop-shadow-sm">{question.questionLetter}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          {question.options.map((opt, idx) => {
            let buttonClass = "bg-white border-b-4 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300";
            
            if (selectedAnswer !== null) {
              if (opt === question.correctAnswer) {
                buttonClass = "bg-emerald-500 border-emerald-600 text-white border-b-4 shadow-lg scale-[1.02] z-10";
              } else if (opt === selectedAnswer) {
                buttonClass = "bg-rose-500 border-rose-600 text-white border-b-0 translate-y-1";
              } else {
                buttonClass = "bg-slate-100 border-slate-200 text-slate-400 opacity-50 border-b-0 translate-y-1";
              }
            } else {
               buttonClass += " active:border-b-0 active:translate-y-1";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                disabled={selectedAnswer !== null}
                className={`py-6 rounded-2xl text-3xl font-black transition-all duration-150 ease-out focus:outline-none ${buttonClass}`}
              >
                {opt}
              </button>
            )
          })}
        </div>
      </div>
    );
  };

  const renderSummary = () => {
    const total = quizQuestions.length;
    const isPerfect = streak === total;
    
    return (
      <div className="w-full animate-fade-in flex flex-col items-center pb-12">
        <h2 className="text-5xl font-black text-slate-800 mb-4">Level Complete!</h2>
        <p className="text-xl text-slate-500 mb-8">Great job practicing your Cyrillic.</p>
        
        {isPerfect && (
          <div className="bg-orange-100 text-orange-500 px-6 py-3 rounded-2xl font-black text-2xl mb-8 animate-bounce flex items-center shadow-sm">
            <FlameIcon className="w-8 h-8 mr-2" />
            Perfect Run!
          </div>
        )}
        
        <button 
          onClick={backToMenu}
          className="w-full max-w-sm bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl py-5 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 focus:outline-none"
        >
          Back to Menu
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 sm:p-6 flex flex-col items-center selection:bg-indigo-200 select-none">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatUp {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-50px) scale(1.5); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .floating-text {
          animation: floatUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        * {
          -webkit-tap-highlight-color: transparent;
        }
        body {
          overscroll-behavior-y: none;
        }
      `}</style>
      
      <div className="w-full max-w-4xl mx-auto flex flex-col min-h-[90vh]">
        {renderTopBar()}
        
        <div className="flex-grow flex flex-col justify-center">
          {currentScreen === 'menu' && renderMenu()}
          {currentScreen === 'learn' && renderLearn()}
          {currentScreen === 'quiz' && renderQuiz()}
          {currentScreen === 'summary' && renderSummary()}
        </div>
      </div>
    </div>
  );
}