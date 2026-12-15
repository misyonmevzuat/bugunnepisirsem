import React, { useState, useEffect } from 'react';
import { Recipe } from '../types/recipe';
import {
  X,
  Clock,
  Flame,
  Heart,
  Users,
  ChefHat,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Circle,
  Lightbulb,
  Share2,
  Printer,
  ShoppingBag,
  Bell,
} from 'lucide-react';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (recipe: Recipe) => void;
  onAddToShoppingList: (items: string[]) => void;
}

const formatScaledNumber = (val: number): string => {
  if (Number.isInteger(val)) return String(val);
  const rounded = Math.round(val * 10) / 10;
  if (Math.abs(rounded - Math.round(rounded)) < 0.05) {
    return String(Math.round(rounded));
  }
  return String(rounded).replace(/\.0$/, '');
};

const parseTokenNumber = (token: string): number | null => {
  if (token.includes('/')) {
    const [num, den] = token.split('/').map(Number);
    if (!isNaN(num) && !isNaN(den) && den !== 0) return num / den;
    return null;
  }
  const normalized = token.replace(',', '.');
  const parsed = Number(normalized);
  return isNaN(parsed) ? null : parsed;
};

const scaleIngredientAmount = (amount: string, ratio: number): string => {
  if (Math.abs(ratio - 1) < 0.01) return amount;
  return amount.replace(
    /(\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?)(?:\s*-\s*(\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?))?/g,
    (match, first, second) => {
      const n1 = parseTokenNumber(first.replace(/\s+/g, ''));
      if (n1 === null) return match;
      const scaled1 = formatScaledNumber(n1 * ratio);
      if (second) {
        const n2 = parseTokenNumber(second.replace(/\s+/g, ''));
        if (n2 !== null) {
          return `${scaled1}-${formatScaledNumber(n2 * ratio)}`;
        }
      }
      return scaled1;
    }
  );
};

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddToShoppingList,
}) => {
  if (!recipe) return null;

  return (
    <RecipeDetailModalContent
      recipe={recipe}
      onClose={onClose}
      isFavorite={isFavorite}
      onToggleFavorite={onToggleFavorite}
      onAddToShoppingList={onAddToShoppingList}
    />
  );
};

const RecipeDetailModalContent: React.FC<{
  recipe: Recipe;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (recipe: Recipe) => void;
  onAddToShoppingList: (items: string[]) => void;
}> = ({
  recipe,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddToShoppingList,
}) => {
  // Servings multiplier
  const [servings, setServings] = useState<number>(recipe.servings || 4);
  const baseServings = recipe.servings || 4;
  const ratio = servings / baseServings;
  const [copiedToast, setCopiedToast] = useState(false);

  // Completed steps tracking
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  // Checked ingredients tracking
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);

  // Cooking Timer state
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [activeStepTimer, setActiveStepTimer] = useState<number | null>(null);

  // Speech synthesis state & free voice selection (female Turkish voice prioritized)
  const [speechSupported, setSpeechSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [trVoices, setTrVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>(() => {
    try {
      return localStorage.getItem('bugun_ne_pisirsem_voice_uri') || '';
    } catch {
      return '';
    }
  });
  const [voiceMode, setVoiceMode] = useState<'female' | 'default'>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_voice_mode');
      return saved === 'default' ? 'default' : 'female';
    } catch {
      return 'female';
    }
  });

  const isFemaleVoiceName = (name: string) =>
    /emel|yelda|seda|filiz|zeynep|ayşe|ayse|derya|elif|female|kadın|kadin|woman|google türkçe|google turkce/i.test(name);

  const isMaleVoiceName = (name: string) =>
    /tolga|mehmet|ahmet|kemal|ali|can|male|erkek|man\b/i.test(name);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechSupported(false);
      return;
    }

    const loadVoices = () => {
      try {
        const all = window.speechSynthesis.getVoices();
        const turkish = all.filter((v) => v.lang.toLowerCase().startsWith('tr'));
        const pool = turkish.length > 0 ? turkish : all;

        const sorted = [...pool].sort((a, b) => {
          const score = (v: SpeechSynthesisVoice) => {
            let s = 0;
            if (v.lang.toLowerCase().startsWith('tr')) s += 50;
            if (/natural|online|google/i.test(v.name)) s += 20;
            if (isFemaleVoiceName(v.name)) s += 40;
            if (isMaleVoiceName(v.name)) s -= 30;
            return s;
          };
          return score(b) - score(a);
        });

        setTrVoices(sorted);

        if (sorted.length > 0) {
          setSelectedVoiceURI((prev) => {
            if (prev && sorted.some((v) => v.voiceURI === prev)) return prev;
            const bestFemale = sorted.find((v) => isFemaleVoiceName(v.name)) || sorted[0];
            return bestFemale.voiceURI;
          });
        }
      } catch {
        setSpeechSupported(false);
      }
    };

    loadVoices();
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    } catch {}
    return () => {
      try {
        window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      } catch {}
    };
  }, []);

  // Reset states when recipe changes
  useEffect(() => {
    setServings(recipe.servings || 4);
    setCompletedSteps([]);
    setCheckedIngredients([]);
    setTimerSeconds(null);
    setTimerRunning(false);
    setActiveStepTimer(null);
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {}
    setIsSpeaking(false);
  }, [recipe.id]);

  // Timer countdown loop
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSeconds !== null && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else if (timerSeconds === 0 && timerRunning) {
      setTimerRunning(false);
      // Play a gentle sound alert
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
        osc.stop(audioCtx.currentTime + 1.2);
      } catch (e) {
        console.log('Audio not supported');
      }
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  const startTimerForMinutes = (minutes: number, stepNum: number) => {
    setTimerSeconds(minutes * 60);
    setActiveStepTimer(stepNum);
    setTimerRunning(true);
  };

  const toggleStepCompleted = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber) ? prev.filter((s) => s !== stepNumber) : [...prev, stepNumber]
    );
  };

  const toggleIngredientChecked = (name: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
  };

  const handleVoiceChange = (uri: string) => {
    setSelectedVoiceURI(uri);
    try {
      localStorage.setItem('bugun_ne_pisirsem_voice_uri', uri);
    } catch {}
    try {
      if (isSpeaking && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    } catch {}
  };

  const handleVoiceModeToggle = (mode: 'female' | 'default') => {
    setVoiceMode(mode);
    try {
      localStorage.setItem('bugun_ne_pisirsem_voice_mode', mode);
    } catch {}
    try {
      if (isSpeaking && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    } catch {}
  };

  const handleSpeakRecipe = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    try {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      window.speechSynthesis.cancel();

      const fullText = `${recipe.title}. ${recipe.description}. Malzemeler: ${recipe.ingredients
        .map((i) => `${i.amount} ${i.name}`)
        .join(', ')}. Yapılışı: ${recipe.instructions
        .map((ins) => `Adım ${ins.stepNumber}: ${ins.text}`)
        .join('. ')}`;

      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = 'tr-TR';

      const chosenVoice = trVoices.find((v) => v.voiceURI === selectedVoiceURI) || trVoices[0];
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang || 'tr-TR';
      }

      const naturallyFemale = chosenVoice ? isFemaleVoiceName(chosenVoice.name) : false;
      if (voiceMode === 'female') {
        utterance.pitch = naturallyFemale ? 1.04 : 1.22;
        utterance.rate = 0.96;
      } else {
        utterance.pitch = 1.0;
        utterance.rate = 0.96;
      }

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: recipe.title,
        text: `${recipe.title} - ${recipe.description}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(
        `${recipe.title} (${servings} kişilik)\n\nKalori: ${recipe.nutrition.calories} kcal / porsiyon\n\nMalzemeler:\n${recipe.ingredients
          .map((i) => `- ${scaleIngredientAmount(i.amount, ratio)} ${i.name}`)
          .join('\n')}\n\nBugün Ne Pişirsem! uygulamasından hazırlandı.`
      ).catch(() => {});
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2500);
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {}
  };

  const formatTimerDisplay = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Missing ingredients (unchecked) to add to shopping list
  const missingIngredients = recipe.ingredients
    .filter((i) => !checkedIngredients.includes(i.name))
    .map((i) => `${scaleIngredientAmount(i.amount, ratio)} ${i.name}`);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
          {/* Top 2-Column Uncropped Hero */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-6 relative aspect-[4/3] w-full rounded-2xl bg-emerald-950/5 overflow-hidden shadow-[0_12px_30px_-6px_rgba(6,78,59,0.22),0_4px_14px_-2px_rgba(0,0,0,0.12)] ring-1 ring-emerald-200/80">
              {recipe.imageUrl ? (
                <img
                  src={recipe.imageUrl}
                  alt={recipe.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-emerald-800 to-teal-800 flex items-center justify-center text-white/50">
                  <ChefHat className="w-20 h-20" />
                </div>
              )}
            </div>

            <div className="md:col-span-6 rounded-2xl bg-white p-5 sm:p-6 shadow-[0_12px_30px_-6px_rgba(6,78,59,0.14),0_4px_14px_-2px_rgba(0,0,0,0.08)] ring-1 ring-emerald-200/80 flex flex-col justify-start space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-gray-500">
                  <span className="font-bold text-emerald-800">
                    {recipe.cuisine === 'turkish' ? '🇹🇷 ' : '🌍 '}
                    {recipe.cuisineOrigin}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-emerald-700">
                    {recipe.category === 'yemek'
                      ? 'Ana Yemek'
                      : recipe.category === 'tatli'
                      ? 'Tatlı'
                      : recipe.category === 'meze'
                      ? 'Meze'
                      : 'Salata'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{recipe.difficulty}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-1.5 shrink-0">
                  {speechSupported && (
                    <button
                      type="button"
                      onClick={handleSpeakRecipe}
                      className={`p-2 rounded-full border transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'bg-white border-gray-200 hover:bg-emerald-50 text-gray-700'
                      }`}
                      title={isSpeaking ? 'Okumayı Durdur' : 'Tarifi Sesli Oku'}
                    >
                      {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  )}

                  <div className="relative">
                    <button
                      type="button"
                      onClick={handleShare}
                      className="p-2 rounded-full bg-white border border-gray-200 hover:bg-emerald-50 text-gray-700 transition-colors cursor-pointer"
                      title="Paylaş / Kopyala"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    {copiedToast && (
                      <span className="absolute top-10 right-0 whitespace-nowrap px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold shadow-lg z-20">
                        Panoya kopyalandı!
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(recipe)}
                    className="p-2 rounded-full bg-white border border-gray-200 hover:bg-rose-50 text-gray-700 transition-colors cursor-pointer"
                    title="Favoriye Ekle/Kaldır"
                  >
                    <Heart className={`w-4 h-4 ${isFavorite ? 'text-rose-500 fill-rose-500' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
                    title="Kapat"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
                  {recipe.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {recipe.description}
                </p>
              </div>

              {/* Free Voice Selector & Listen Bar */}
              {speechSupported && (
                <div className="mt-auto pt-3 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleSpeakRecipe}
                    className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      isSpeaking
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-200'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isSpeaking ? 'Okumayı Durdur' : 'Sesli Dinle'}</span>
                  </button>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center bg-gray-100 p-0.5 rounded-lg border border-gray-200 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => handleVoiceModeToggle('female')}
                        className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                          voiceMode === 'female' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-gray-600'
                        }`}
                      >
                        Kadın Sesi
                      </button>
                      <button
                        type="button"
                        onClick={() => handleVoiceModeToggle('default')}
                        className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                          voiceMode === 'default' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-gray-600'
                        }`}
                      >
                        Doğal Ton
                      </button>
                    </div>

                    {trVoices.length > 0 && (
                      <select
                        value={selectedVoiceURI}
                        onChange={(e) => handleVoiceChange(e.target.value)}
                        aria-label="Ücretsiz Ses Seçimi"
                        className="max-w-[165px] px-2 py-1 rounded-lg border border-emerald-200 bg-white text-[11px] font-semibold text-gray-700 focus:outline-hidden focus:ring-1 focus:ring-emerald-400 cursor-pointer truncate"
                      >
                        {trVoices.map((v) => (
                          <option key={v.voiceURI} value={v.voiceURI}>
                            {v.name.replace(/Microsoft |Google |Online \(Natural\) - Turkish \(Turkey\)/gi, '').trim() || v.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Quick Metrics Bar & Portion Adjuster */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
            {/* Calories per serving */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <Flame className="w-5 h-5 text-emerald-600 fill-emerald-500" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase text-gray-500">Kalori</span>
                <span className="text-base font-extrabold text-emerald-700">
                  {recipe.nutrition.calories} kcal
                  <span className="text-[10px] font-normal text-gray-500 block">/ porsiyon</span>
                </span>
              </div>
            </div>

            {/* Total cooking time */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase text-gray-500">Süre</span>
                <span className="text-base font-extrabold text-teal-700">
                  {recipe.prepTimeMinutes + recipe.cookTimeMinutes} dk
                  <span className="text-[10px] font-normal text-gray-500 block">
                    ({recipe.prepTimeMinutes} haz. + {recipe.cookTimeMinutes} piş.)
                  </span>
                </span>
              </div>
            </div>

            {/* Portion / Servings Adjuster */}
            <div className="flex items-center space-x-3 col-span-2 sm:col-span-2 justify-between bg-white px-3 py-1.5 rounded-xl border border-emerald-200 shadow-2xs">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-gray-700">Porsiyon:</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setServings((prev) => Math.max(1, prev - 1))}
                  className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center justify-center text-sm transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm font-extrabold text-emerald-900">
                  {servings}
                </span>
                <button
                  type="button"
                  onClick={() => setServings((prev) => prev + 1)}
                  className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center justify-center text-sm transition-colors"
                >
                  +
                </button>
                <span className="text-[11px] text-gray-400">kişilik</span>
              </div>
            </div>
          </div>

          {/* Detailed Nutritional Breakdown Chart/Bar */}
          <div className="p-4 rounded-2xl bg-white border border-emerald-200/90 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center space-x-1.5">
                <Flame className="w-3.5 h-3.5 text-emerald-600" />
                <span>Besin Değerleri ve Makrolar ({servings} porsiyon için {Math.round(recipe.nutrition.calories * ratio)} kcal)</span>
              </h4>
              <span className="text-[11px] font-medium text-gray-400">Porsiyon başı ortalama</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <span className="text-[11px] font-bold text-gray-500 block">PROTEİN</span>
                <span className="text-lg font-extrabold text-emerald-700">{recipe.nutrition.protein}g</span>
                <div className="w-full bg-emerald-200 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-emerald-600 h-full" style={{ width: `${Math.min(100, recipe.nutrition.protein * 2)}%` }} />
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-teal-50/70 border border-teal-100">
                <span className="text-[11px] font-bold text-gray-500 block">KARBONHİDRAT</span>
                <span className="text-lg font-extrabold text-teal-700">{recipe.nutrition.carbs}g</span>
                <div className="w-full bg-teal-200 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-teal-600 h-full" style={{ width: `${Math.min(100, recipe.nutrition.carbs * 1.5)}%` }} />
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                <span className="text-[11px] font-bold text-gray-500 block">YAĞ</span>
                <span className="text-lg font-extrabold text-amber-700">{recipe.nutrition.fat}g</span>
                <div className="w-full bg-amber-200 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-amber-600 h-full" style={{ width: `${Math.min(100, recipe.nutrition.fat * 2.5)}%` }} />
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-lime-50/70 border border-lime-100">
                <span className="text-[11px] font-bold text-gray-500 block">LİF</span>
                <span className="text-lg font-extrabold text-lime-700">{recipe.nutrition.fiber || 3}g</span>
                <div className="w-full bg-lime-200 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-lime-600 h-full" style={{ width: `${Math.min(100, (recipe.nutrition.fiber || 3) * 10)}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Active Floating Cooking Countdown Timer banner if active */}
          {timerSeconds !== null && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg neon-glow-md flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center animate-pulse">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-emerald-100 block">
                    {activeStepTimer ? `Adım ${activeStepTimer} Pişirme Sayacı` : 'Mutfak Zamanlayıcısı'}
                  </span>
                  <span className="text-2xl font-black font-mono tracking-wider">
                    {formatTimerDisplay(timerSeconds)}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="px-3 py-1.5 rounded-xl bg-white text-emerald-800 font-bold text-xs hover:bg-emerald-50 transition-colors flex items-center space-x-1"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{timerRunning ? 'Durdur' : 'Devam Et'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerSeconds(null);
                    setTimerRunning(false);
                    setActiveStepTimer(null);
                  }}
                  className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
                  title="Sıfırla"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Two Columns: Ingredients (left) & Step-by-Step Instructions (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Ingredients Column (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-gray-900 flex items-center space-x-2">
                  <ChefHat className="w-5 h-5 text-emerald-600" />
                  <span>Malzemeler ({recipe.ingredients.length})</span>
                </h3>

                {missingIngredients.length > 0 && (
                  <button
                    onClick={() => onAddToShoppingList(missingIngredients)}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>Eksikleri Listeye Ekle</span>
                  </button>
                )}
              </div>

              <p className="text-xs text-gray-500">
                Hazırladığınız malzemeleri işaretleyin ({checkedIngredients.length}/{recipe.ingredients.length} tamam):
              </p>

              <div className="space-y-2">
                {recipe.ingredients.map((ing, idx) => {
                  const isChecked = checkedIngredients.includes(ing.name);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleIngredientChecked(ing.name)}
                      className={`flex items-start space-x-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50/50 border-emerald-200 text-gray-400 line-through'
                          : 'bg-white hover:bg-emerald-50/30 border-gray-100 text-gray-800 shadow-2xs'
                      }`}
                    >
                      <button type="button" className="mt-0.5 shrink-0 text-emerald-600">
                        {isChecked ? (
                          <CheckCircle2 className="w-4 h-4 fill-emerald-500 text-white" />
                        ) : (
                          <Circle className="w-4 h-4 text-gray-300" />
                        )}
                      </button>
                      <div className="text-xs font-medium flex-1 flex justify-between gap-2">
                        <span>{ing.name}</span>
                        <span className="font-bold text-emerald-800 ml-2 shrink-0 text-right">
                          {scaleIngredientAmount(ing.amount, ratio)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chef Tips in Glowing Emerald Box */}
              {recipe.tips && recipe.tips.length > 0 && (
                <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white border border-emerald-300 shadow-xs neon-glow-sm">
                  <div className="flex items-center space-x-2 text-emerald-800 font-extrabold text-xs uppercase tracking-wider mb-2">
                    <Lightbulb className="w-4 h-4 text-emerald-600" />
                    <span>Şefin Püf Noktaları</span>
                  </div>
                  <ul className="space-y-2">
                    {recipe.tips.map((tip, idx) => (
                      <li key={idx} className="text-xs text-gray-700 flex items-start space-x-2 leading-relaxed">
                        <span className="text-emerald-500 font-bold shrink-0">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Instructions Column (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-gray-900">
                  Adım Adım Hazırlanışı
                </h3>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                  {completedSteps.length}/{recipe.instructions.length} Adım Bitti
                </span>
              </div>

              <div className="space-y-3.5">
                {recipe.instructions.map((step) => {
                  const isDone = completedSteps.includes(step.stepNumber);
                  return (
                    <div
                      key={step.stepNumber}
                      className={`relative p-4 rounded-2xl border transition-all ${
                        isDone
                          ? 'bg-emerald-50/40 border-emerald-200/60 opacity-80'
                          : 'bg-white border-emerald-200/90 shadow-2xs hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start space-x-3">
                          <button
                            type="button"
                            onClick={() => toggleStepCompleted(step.stepNumber)}
                            className="mt-0.5 shrink-0 text-emerald-600"
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-5 h-5 fill-emerald-500 text-white" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-emerald-300 flex items-center justify-center text-[10px] font-bold text-emerald-700">
                                {step.stepNumber}
                              </div>
                            )}
                          </button>
                          <div className="flex-1">
                            <h5 className="text-xs font-extrabold text-emerald-800 mb-1">
                              {step.stepNumber}. Adım
                            </h5>
                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                              {step.text}
                            </p>
                          </div>
                        </div>

                        {/* Step Timer Launch Button if step has time */}
                        {step.timerMinutes && (
                          <button
                            type="button"
                            onClick={() => startTimerForMinutes(step.timerMinutes!, step.stepNumber)}
                            className="shrink-0 flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-emerald-100/80 hover:bg-emerald-200 text-emerald-900 font-bold text-xs shadow-2xs transition-all active:scale-95"
                            title={`${step.timerMinutes} dakikalık pişirme sayacını başlat`}
                          >
                            <Clock className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{step.timerMinutes} dk</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-gray-50/90 border-t border-emerald-100 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <span>Afiyet olsun! Şimdiden ellerinize sağlık. 🌿</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-gray-700 bg-white hover:bg-gray-100 border border-gray-200 shadow-2xs flex items-center space-x-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tarifi Yazdır</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
