import { useState, useCallback } from 'react';
import { cva } from 'class-variance-authority';
import styles from './App.module.css';

interface Letter {
  cyr: string;
  lat: string;
  sound: string;
  bgWord: string;
  enWord: string;
}

interface Level {
  id: number;
  title: string;
  description: string;
  color: string;
  letters: Letter[];
}

const ALPHABET_DATA: Level[] = [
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

const levelCard = cva(styles.levelCard, {
  variants: {
    levelId: {
      1: styles.levelCardL1,
      2: styles.levelCardL2,
      3: styles.levelCardL3,
      4: styles.levelCardL4,
    }
  }
});

const badgeIndex = cva(styles.badgeIndex, {
  variants: {
    levelId: {
      1: styles.badgeL1,
      2: styles.badgeL2,
      3: styles.badgeL3,
      4: styles.badgeL4,
    }
  }
});

const progressBarFill = cva(styles.progressBarFill, {
  variants: {
    levelId: {
      1: styles.barL1,
      2: styles.barL2,
      3: styles.barL3,
      4: styles.barL4,
    }
  }
});

const cardBack = cva([styles.cardFace, styles.cardBack], {
  variants: {
    levelId: {
      1: styles.backL1,
      2: styles.backL2,
      3: styles.backL3,
      4: styles.backL4,
    }
  }
});

const quizOptionBtn = cva(styles.quizBtn, {
  variants: {
    state: {
      default: styles.quizBtnDefault,
      correct: styles.quizBtnCorrect,
      incorrect: styles.quizBtnIncorrect,
      disabled: styles.quizBtnDisabled,
    }
  },
  defaultVariants: {
    state: 'default'
  }
});

interface IconProps {
  className?: string;
}

const StarIcon = ({ className }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

const VolumeIcon = ({ className }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
  </svg>
);

const FlameIcon = ({ className }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-3.545 3.75 3.75 0 013.255 3.717z" clipRule="evenodd" />
  </svg>
);

interface QuizQuestion {
  questionLetter: string;
  correctAnswer: string;
  options: string[];
  sound: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('menu');
  const [totalXP, setTotalXP] = useState<number>(0);
  
  const [activeLevel, setActiveLevel] = useState<Level | null>(null);
  const [flashcardIndex, setFlashcardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [floatingText, setFloatingText] = useState<string | null>(null);

  const allLetters = ALPHABET_DATA.flatMap(level => level.letters);

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'bg-BG';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const startLearning = (level: Level) => {
    setActiveLevel(level);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setCurrentScreen('learn');
    setTimeout(() => speak(level.letters[0].cyr), 300);
  };

  const flipCard = () => {
    if (!activeLevel) return;
    setIsFlipped(!isFlipped);
    if (!isFlipped) {
      const letter = activeLevel.letters[flashcardIndex];
      speak(`${letter.cyr}, ${letter.bgWord}`);
    }
  };

  const nextFlashcard = () => {
    if (!activeLevel) return;
    if (flashcardIndex < activeLevel.letters.length - 1) {
      setFlashcardIndex(prev => prev + 1);
      setIsFlipped(false);
      setTimeout(() => speak(activeLevel.letters[flashcardIndex + 1].cyr), 300);
    } else {
      prepareQuiz(activeLevel);
    }
  };

  const prepareQuiz = (level: Level) => {
    const questions = level.letters.map(letter => {
      const wrongAnswers: string[] = [];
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

  const handleAnswer = (answer: string) => {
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
    <div className={styles.topBar}>
      <button onClick={backToMenu} className={styles.backBtn}>
        <svg className={styles.backIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path>
        </svg>
        {currentScreen === 'menu' ? 'Home' : 'Back'}
      </button>
      <div className={styles.badgesGroup}>
        {streak >= 3 && currentScreen === 'quiz' && (
          <div className={`${styles.streakBadge} animate-bounce-slow`}>
            <FlameIcon className={styles.streakIcon} />
            {streak} Streak!
          </div>
        )}
        <div className={styles.xpBadge}>
          <StarIcon className={styles.xpIcon} />
          {totalXP} XP
        </div>
      </div>
    </div>
  );

  const renderMenu = () => (
    <div className={`${styles.menuScreen} animate-fade-in`}>
      <div className={styles.titleSection}>
        <h1 className={styles.title}>Bulgarian Quest</h1>
        <p className={styles.subtitle}>Master the Cyrillic alphabet and earn XP</p>
      </div>
      
      <div className={styles.levelsGrid}>
        {ALPHABET_DATA.map((level, idx) => (
          <button
            key={level.id}
            onClick={() => startLearning(level)}
            className={levelCard({ levelId: level.id as 1 | 2 | 3 | 4 })}
          >
            <div className={styles.cardHeader}>
              <h2 className={styles.levelTitle}>{level.title}</h2>
              <div className={badgeIndex({ levelId: level.id as 1 | 2 | 3 | 4 })}>
                {idx + 1}
              </div>
            </div>
            <p className={styles.levelDesc}>{level.description}</p>
            <div className={styles.letterPills}>
              {level.letters.map((l, i) => (
                <span key={i} className={styles.letterPill}>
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
    if (!activeLevel) return null;
    const currentLetter = activeLevel.letters[flashcardIndex];
    const progress = (flashcardIndex / activeLevel.letters.length) * 100;

    return (
      <div className={`${styles.learnScreen} animate-fade-in`}>
        <div className={styles.progressInfo}>
          <span>{activeLevel.title}</span>
          <span>{flashcardIndex + 1} / {activeLevel.letters.length}</span>
        </div>

        <div className={styles.progressBar}>
          <div 
            className={progressBarFill({ levelId: activeLevel.id as 1 | 2 | 3 | 4 })} 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div 
          onClick={flipCard}
          className={styles.flashcardWrapper}
        >
          <div className={`${styles.flashcardInner} ${isFlipped ? styles.flashcardInnerFlipped : ''}`}>
            {/* Front of card */}
            <div className={`${styles.cardFace} ${styles.cardFront}`}>
              <button 
                onClick={(e) => { e.stopPropagation(); speak(currentLetter.cyr); }}
                className={`${styles.volumeBtn} ${styles.frontVolBtn}`}
              >
                <VolumeIcon className={styles.volIcon} />
              </button>
              <span className={styles.charCyr}>{currentLetter.cyr}</span>
              <div className={styles.tapTip}>Tap to flip</div>
            </div>

            {/* Back of card */}
            <div className={cardBack({ levelId: activeLevel.id as 1 | 2 | 3 | 4 })}>
              <button 
                onClick={(e) => { e.stopPropagation(); speak(`${currentLetter.cyr}, ${currentLetter.bgWord}`); }}
                className={`${styles.volumeBtn} ${styles.backVolBtn}`}
              >
                <VolumeIcon className={styles.volIcon} />
              </button>
              <span className={styles.charLat}>{currentLetter.lat}</span>
              <span className={styles.charSound}>
                {currentLetter.sound}
              </span>
              <div className={styles.vocabDrawer}>
                <span className={styles.vocabLabel}>Vocabulary</span>
                <span className={styles.vocabWord}>{currentLetter.bgWord}</span>
                <span className={styles.vocabEn}>{currentLetter.enWord}</span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={nextFlashcard}
          className={styles.ctaBtn}
        >
          {flashcardIndex < activeLevel.letters.length - 1 ? 'Next Letter' : 'Start Boss Quiz ⚔️'}
        </button>
      </div>
    );
  };

  const renderQuiz = () => {
    const question = quizQuestions[currentQuestionIndex];
    if (!question) return null;
    const progress = (currentQuestionIndex / quizQuestions.length) * 100;

    return (
      <div className={`${styles.quizScreen} animate-fade-in`}>
        {floatingText && (
          <div className={`${styles.floatingText} floating-text`}>
            {floatingText}
          </div>
        )}

        <div className={styles.progressBar}>
          <div className={`${styles.progressBarFill} ${styles.barL3}`} style={{ width: `${progress}%` }}></div>
        </div>

        <div className={styles.quizQuestionCard}>
          <button 
            onClick={() => speak(question.questionLetter)}
            className={`${styles.volumeBtn} ${styles.frontVolBtn}`}
          >
            <VolumeIcon className={styles.volIcon} />
          </button>
          <span className={styles.quizLabel}>Find the sound</span>
          <span className={styles.quizLetter}>{question.questionLetter}</span>
        </div>

        <div className={styles.optionsGrid}>
          {question.options.map((opt, idx) => {
            let buttonState: 'default' | 'correct' | 'incorrect' | 'disabled' = 'default';
            
            if (selectedAnswer !== null) {
              if (opt === question.correctAnswer) {
                buttonState = 'correct';
              } else if (opt === selectedAnswer) {
                buttonState = 'incorrect';
              } else {
                buttonState = 'disabled';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                disabled={selectedAnswer !== null}
                className={quizOptionBtn({ state: buttonState })}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSummary = () => {
    const total = quizQuestions.length;
    const isPerfect = streak === total;
    
    return (
      <div className={`${styles.summaryScreen} animate-fade-in`}>
        <h2 className={styles.summaryTitle}>Level Complete!</h2>
        <p className={styles.summaryDesc}>Great job practicing your Cyrillic.</p>
        
        {isPerfect && (
          <div className={`${styles.perfectBadge} animate-bounce-slow`}>
            <FlameIcon className={styles.perfectIcon} />
            Perfect Run!
          </div>
        )}
        
        <button 
          onClick={backToMenu}
          className={styles.ctaBtn}
        >
          Back to Menu
        </button>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {renderTopBar()}
      
      <main className={styles.main}>
        {currentScreen === 'menu' && renderMenu()}
        {currentScreen === 'learn' && renderLearn()}
        {currentScreen === 'quiz' && renderQuiz()}
        {currentScreen === 'summary' && renderSummary()}
      </main>
    </div>
  );
}
