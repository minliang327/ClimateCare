
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  AlertTriangle, 
  Home, 
  CloudSun, 
  RefreshCw,
  MapPin,
  ChevronRight,
  BookOpen,
  HeartPulse,
  Share2,
  Sparkles,
  Utensils,
  Coffee,
  Info,
  Wind as WindIcon,
  Snowflake,
  Edit2,
  Play,
  Moon,
  Sun,
  Soup,
  ShieldCheck
} from 'lucide-react';
import { WeatherData, DerivedIndicators, RiskCategory, AIResponse, MealPlan } from './types';
import { calculateDerivedIndicators, getWindSpeedFromLevel } from './services/weatherLogic';
import { getPersonalizedAIContent } from './services/geminiService';
import { RISK_MAPPING } from './constants';

type Tab = 'care' | 'food' | 'health';

const KNOWLEDGE_BASE = [
  {
    title: "什么是“风寒效应”？",
    category: "气象科普",
    icon: <WindIcon className="text-cyan-400" />,
    content: "当空气流动时，会加速体表水分蒸发并带走热量。同样是0度，4级风会比无风时让体感下降5度以上。",
    color: "from-blue-50 to-white"
  },
  {
    title: "台风天为什么会胸闷？",
    category: "健康科普",
    icon: <Info className="text-amber-400" />,
    content: "台风前夕气压骤降，会导致空气中氧含量降低，心血管较弱的长辈容易感到憋气不适。",
    color: "from-amber-50 to-white"
  },
  {
    title: "湿度与骨关节痛",
    category: "生活百科",
    icon: <Droplets className="text-indigo-400" />,
    content: "湿度过大时，大气压力下降，滑膜分泌液增加，会导致关节压力增大，从而引发或加重关节痛。",
    color: "from-indigo-50 to-white"
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('care');
  const [locationName, setLocationName] = useState<string>('家里');
  const [weather, setWeather] = useState<WeatherData>({ temperature: 5, humidity: 45, windLevel: 4, windSpeed: 4.5 });
  const [aiData, setAiData] = useState<AIResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const derived = useMemo(() => calculateDerivedIndicators(weather), [weather]);
  const currentDressing = RISK_MAPPING[derived.riskCategory];

  const refreshAIContent = useCallback(async () => {
    setLoading(true);
    const content = await getPersonalizedAIContent(weather, derived);
    setAiData(content);
    setLoading(false);
  }, [weather, derived]);

  useEffect(() => { 
    refreshAIContent(); 
  }, [derived.riskCategory]);

  const handleInputChange = (field: keyof WeatherData, value: number) => {
    const newWeather = { ...weather, [field]: value };
    if (field === 'windLevel') newWeather.windSpeed = getWindSpeedFromLevel(Math.min(12, Math.floor(value)));
    setWeather(newWeather);
  };

  const openBilibili = (keyword: string) => {
    window.open(`https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword + ' 做法 老年人健康')}`, '_blank');
  };

  // Weather Effects Logic
  const isFreezing = weather.temperature <= 0;
  const isCold = weather.temperature > 0 && weather.temperature <= 10;
  const isWindy = weather.windLevel >= 5;
  const isHighHeat = weather.temperature >= 35;

  return (
    <div className={`max-w-md mx-auto min-h-screen transition-all duration-1000 bg-slate-50 pb-32 font-sans relative overflow-hidden`}>
      
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {isFreezing && (
          <div className="absolute inset-0 border-[20px] border-blue-200/20 pointer-events-none transition-opacity duration-1000 z-10" style={{ boxShadow: 'inset 0 0 100px rgba(191, 219, 254, 0.4)' }} />
        )}
        {isFreezing && <Snowflake className="absolute top-20 right-10 text-blue-200/30 animate-bounce" size={120} />}
        {isCold && !isFreezing && <div className="absolute inset-0 bg-blue-400/5 transition-opacity duration-1000" />}
        {isWindy && (
          <div className="absolute inset-0 overflow-hidden opacity-30">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className={`absolute w-[300%] h-px bg-gradient-to-r from-transparent via-white/80 to-transparent rotate-[-15deg] animate-[wind_3s_linear_infinite]`}
                style={{ top: `${20 * i}%`, animationDelay: `${i * 0.5}s` }} 
              />
            ))}
          </div>
        )}
        {isHighHeat && <div className="absolute inset-0 bg-orange-500/10 animate-[pulse_6s_ease-in-out_infinite]" />}
      </div>

      {/* Header */}
      <header className="px-6 pt-12 pb-6 relative z-10 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-1.5 text-slate-400 mb-1">
            <MapPin size={14} className="text-blue-500" />
            <span className="text-xs font-bold">{locationName}</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter flex items-center gap-2">
            知冷知热 <Sparkles className="text-amber-400" size={18} />
          </h1>
        </div>
        <button 
          onClick={() => {
            const newName = prompt('修改关心地名称 (如：老家、家里、爸妈家)', locationName);
            if (newName) setLocationName(newName);
          }} 
          className="p-3 bg-white/80 backdrop-blur-xl shadow-xl shadow-black/5 rounded-2xl active:scale-95 transition-all"
        >
          <Edit2 className="text-slate-500" size={18} />
        </button>
      </header>

      <main className="px-6 space-y-6 relative z-10">
        
        {activeTab === 'care' && (
          <>
            {/* Environment Control & Visualization */}
            <section className="bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[40px] p-8 shadow-2xl shadow-slate-200/50">
              <div className="flex justify-between items-start mb-8">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">父母所在地实测</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-8xl font-black text-slate-900 leading-none">{weather.temperature}</span>
                    <span className="text-3xl font-bold text-slate-300">°C</span>
                  </div>
                  <div className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm border ${
                    derived.riskLevel > 4 ? 'bg-orange-50 border-orange-100 text-orange-600' : 'bg-blue-50 border-blue-100 text-blue-600'
                  }`}>
                    <AlertTriangle size={12} /> {derived.riskCategory}
                  </div>
                </div>
                <div className={`p-5 rounded-[32px] text-white shadow-2xl transition-all duration-500 ${
                  derived.riskLevel > 4 ? 'bg-gradient-to-br from-orange-400 to-rose-500' : 'bg-gradient-to-br from-blue-400 to-indigo-600'
                }`}>
                  <CloudSun size={32} />
                </div>
              </div>

              {/* Sliders for manual input */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                    <span>气温调节</span>
                    <span className="text-slate-900">{weather.temperature}°C</span>
                  </div>
                  <input 
                    type="range" min="-20" max="45" value={weather.temperature}
                    onChange={(e) => handleInputChange('temperature', parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-full appearance-none accent-blue-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase block">湿度 {weather.humidity}%</span>
                    <input 
                      type="range" min="0" max="100" value={weather.humidity}
                      onChange={(e) => handleInputChange('humidity', parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-full appearance-none accent-slate-400"
                    />
                  </div>
                  <div className="space-y-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase block">风力 {weather.windLevel}级</span>
                    <input 
                      type="range" min="0" max="12" value={weather.windLevel}
                      onChange={(e) => handleInputChange('windLevel', parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-full appearance-none accent-slate-400"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* AI Advice */}
            <section className="bg-slate-900 rounded-[32px] p-7 text-white shadow-2xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">AI 精选贴士</span>
                </div>
                {loading ? (
                  <div className="h-20 flex items-center justify-center">
                    <RefreshCw className="animate-spin text-slate-600" size={24} />
                  </div>
                ) : (
                  /* Fix: replaced missing aiAdvice with a default literal string */
                  <p className="text-lg font-bold leading-relaxed mb-6 italic">“{aiData?.advice || "正在为您和长辈准备专属关怀建议..."}”</p>
                )}
                <div className="flex gap-3">
                   <button className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-3 rounded-2xl text-xs font-black border border-white/5 transition-all">
                    <Share2 size={14} /> 复制给爸妈
                  </button>
                  <button onClick={refreshAIContent} className="p-3 bg-white/5 rounded-2xl text-slate-400 hover:text-white transition-colors">
                    <RefreshCw size={18} />
                  </button>
                </div>
              </div>
              <div className="absolute -right-4 -bottom-4 w-40 h-40 bg-indigo-500/10 blur-3xl rounded-full" />
            </section>

            {/* Quick Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="bg-blue-50 w-10 h-10 rounded-2xl flex items-center justify-center text-blue-500 mb-4">
                    <Home size={20} />
                  </div>
                  <h3 className="font-black text-slate-800 text-sm">穿衣建议</h3>
                </div>
                <div className="mt-4 flex flex-col gap-1.5">
                  {currentDressing.indoor.slice(0, 2).map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-200" />
                      <span className="text-xs text-slate-500 font-bold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div onClick={() => setActiveTab('food')} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm cursor-pointer hover:border-orange-200 transition-colors flex flex-col justify-between">
                <div>
                  <div className="bg-orange-50 w-10 h-10 rounded-2xl flex items-center justify-center text-orange-500 mb-4">
                    <Soup size={20} />
                  </div>
                  <h3 className="font-black text-slate-800 text-sm">养生饮食</h3>
                </div>
                <div className="mt-4">
                  <span className="text-xs text-slate-500 font-bold">• {aiData?.mealPlan.supplement.name || currentDressing.diet[0]}</span>
                  <div className="mt-2 text-[10px] text-blue-500 font-black flex items-center gap-1">点击查看全天食谱 <ChevronRight size={10} /></div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'food' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-[40px] border border-orange-100 shadow-inner">
               <h2 className="text-2xl font-black text-slate-900 mb-2 flex items-center gap-2">
                 一日三餐养生单 <Utensils className="text-orange-400" size={20} />
               </h2>
               <p className="text-xs text-slate-500 font-bold">针对今日“{derived.riskCategory}”天气AI定制</p>
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-4 text-slate-400">
                 <RefreshCw className="animate-spin" size={32} />
                 <p className="text-sm font-black">AI 正在根据气候挑选新鲜食材...</p>
              </div>
            ) : aiData && (
              <div className="space-y-4">
                {[
                  { time: '早餐', icon: <Sun size={18} className="text-amber-500" />, meal: aiData.mealPlan.breakfast },
                  { time: '午餐', icon: <Sun size={18} className="text-orange-500" />, meal: aiData.mealPlan.lunch },
                  { time: '晚餐', icon: <Moon size={18} className="text-indigo-500" />, meal: aiData.mealPlan.dinner },
                  { time: '养生加餐', icon: <Soup size={18} className="text-emerald-500" />, meal: aiData.mealPlan.supplement },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center justify-between group active:scale-95 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-50 p-3 rounded-2xl">
                        {item.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.time}</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-800">{item.meal.name}</h4>
                        <p className="text-xs text-slate-500 font-bold mt-1 line-clamp-1">{item.meal.benefit}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => openBilibili(item.meal.name)}
                      className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-200 group-hover:bg-blue-600 transition-colors"
                    >
                      <Play size={16} fill="currentColor" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            <p className="text-center text-[10px] text-slate-400 font-bold py-4">
              点击播放按钮，跳转B站查看详细烹饪视频教程
            </p>
          </div>
        )}

        {activeTab === 'health' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 mb-8">
               <h3 className="text-2xl font-black text-slate-900 mb-2">气象与健康百科</h3>
               <p className="text-sm text-slate-500 font-bold leading-relaxed">了解天气变化如何影响长辈的身体机能。</p>
            </div>
            {KNOWLEDGE_BASE.map((item, idx) => (
              <div key={idx} className={`bg-gradient-to-br ${item.color} p-8 rounded-[40px] border border-slate-100 shadow-sm relative overflow-hidden`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-white p-3 rounded-2xl shadow-sm">{item.icon}</div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.category}</span>
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-3">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-bold">{item.content}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modern Tab Bar */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/80 backdrop-blur-3xl rounded-[32px] p-2 flex justify-between items-center shadow-2xl z-50 border border-white/50">
        <button 
          onClick={() => setActiveTab('care')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${activeTab === 'care' ? 'bg-slate-900 rounded-3xl text-white' : 'text-slate-400'}`}
        >
          {/* Fix: ShieldCheck is now imported from lucide-react */}
          <ShieldCheck size={18} strokeWidth={activeTab === 'care' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">今日守护</span>
        </button>
        <button 
          onClick={() => setActiveTab('food')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${activeTab === 'food' ? 'bg-slate-900 rounded-3xl text-white' : 'text-slate-400'}`}
        >
          <Soup size={18} strokeWidth={activeTab === 'food' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">食谱做法</span>
        </button>
        <button 
          onClick={() => setActiveTab('health')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${activeTab === 'health' ? 'bg-slate-900 rounded-3xl text-white' : 'text-slate-400'}`}
        >
          <BookOpen size={18} strokeWidth={activeTab === 'health' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">百科全书</span>
        </button>
      </nav>

      <style>{`
        @keyframes wind {
          0% { transform: translateX(-100%) rotate(-15deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(100%) rotate(-15deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default App;
