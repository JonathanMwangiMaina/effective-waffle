import { useState, useEffect, useCallback } from 'react';
import { flashcards, categories, type Flashcard } from './data/flashcards';
import { Shuffle, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import './App.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filteredCards, setFilteredCards] = useState<Flashcard[]>([...flashcards]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  const updateCard = useCallback(() => {
    setIsFlipped(false);
  }, []);

  useEffect(() => {
    updateCard();
  }, [currentIndex, updateCard]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextCard();
      if (e.key === 'ArrowLeft') prevCard();
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipCard();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, filteredCards.length]);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const shuffleCards = () => {
    const shuffled = [...filteredCards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setFilteredCards(shuffled);
    setCurrentIndex(0);
  };

  const resetCards = () => {
    setFilteredCards([...flashcards]);
    setCurrentIndex(0);
    setActiveCategory('all');
  };

  const filterCards = (category: string) => {
    if (category === 'all') {
      setFilteredCards([...flashcards]);
    } else {
      setFilteredCards(flashcards.filter((card) => card.category === category));
    }
    setCurrentIndex(0);
    setActiveCategory(category);
  };

  const getCategoryLabel = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat ? cat.label : categoryId;
  };

  const currentCard = filteredCards[currentIndex];
  const progress = ((currentIndex + 1) / filteredCards.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4">
      {/* Header */}
      <h1 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold mb-2 gradient-text text-center">
        ☕ Java OOP Flashcards
      </h1>
      <p className="text-[#a0a0a0] mb-8 text-lg text-center">
        Master Object-Oriented Programming Concepts
      </p>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => filterCards(cat.id)}
            className={`px-4 py-2 rounded-full border border-white/20 text-sm transition-all duration-300 ${
              activeCategory === cat.id
                ? 'bg-[#e94560] text-white border-[#e94560]'
                : 'bg-transparent text-[#a0a0a0] hover:bg-white/10'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xl h-1.5 bg-white/10 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full progress-gradient transition-all duration-300 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Flashcard Container */}
      <div className="perspective-1000 w-full max-w-2xl h-[450px] md:h-[400px] mb-6">
        <div
          className={`flashcard relative w-full h-full preserve-3d cursor-pointer ${
            isFlipped ? 'flipped' : ''
          }`}
          onClick={flipCard}
        >
          {/* Front of Card */}
          <div className="card-face card-front absolute w-full h-full backface-hidden rounded-3xl p-8 md:p-10 flex flex-col justify-center items-center text-center shadow-2xl">
            <span className="absolute top-5 left-5 px-3.5 py-1.5 bg-[#e94560]/20 text-[#e94560] rounded-full text-xs font-semibold uppercase tracking-wider">
              {getCategoryLabel(currentCard.category)}
            </span>
            <span className="absolute top-5 right-5 text-[#666] text-sm font-medium">
              {currentIndex + 1}/{filteredCards.length}
            </span>
            <h2 className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-[#eaeaea] leading-relaxed mt-8">
              {currentCard.question}
            </h2>
            <div className="absolute bottom-5 text-[#666] text-sm flex items-center gap-2">
              <span>🖱️ Click to flip</span>
            </div>
          </div>

          {/* Back of Card */}
          <div className="card-face card-back absolute w-full h-full backface-hidden rounded-3xl p-6 md:p-8 flex flex-col justify-center items-center rotate-y-180 shadow-2xl overflow-y-auto">
            <div
              className="answer-content text-[#d0d0d0] leading-relaxed text-left w-full text-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: currentCard.answer }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-5 mt-4">
        <button
          onClick={prevCard}
          className="nav-btn w-12 h-12 rounded-full border-2 border-white/20 bg-transparent text-[#eaeaea] flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-lg text-[#a0a0a0] font-medium min-w-[80px] text-center">
          {currentIndex + 1} / {filteredCards.length}
        </span>
        <button
          onClick={nextCard}
          className="nav-btn w-12 h-12 rounded-full border-2 border-white/20 bg-transparent text-[#eaeaea] flex items-center justify-center"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mt-8 flex-wrap justify-center">
        <button
          onClick={shuffleCards}
          className="btn-primary px-6 py-3 rounded-xl font-semibold text-white text-sm uppercase tracking-wide flex items-center gap-2"
        >
          <Shuffle className="w-4 h-4" />
          Shuffle
        </button>
        <button
          onClick={resetCards}
          className="px-6 py-3 rounded-xl font-semibold text-[#eaeaea] text-sm uppercase tracking-wide flex items-center gap-2 bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="mt-8 text-[#666] text-xs text-center">
        <p>Keyboard shortcuts: ← → to navigate | Space/Enter to flip</p>
      </div>
    </div>
  );
}

export default App;
