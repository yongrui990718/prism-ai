"use client";
import React, { useState, useEffect } from 'react';

export default function PrismApp() {
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [loadingText, setLoadingText] = useState(0);

  useEffect(() => {
    let timer;
    let textTimer;
    if (step === 2) {
      timer = setTimeout(() => { setStep(3); }, 15000);
      textTimer = setInterval(() => {
        setLoadingText((prev) => (prev < 3 ? prev + 1 : prev));
      }, 3500);
    } else {
      setLoadingText(0);
    }
    return () => { clearTimeout(timer); clearInterval(textTimer); };
  }, [step]);

  const speak = (text) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-TW";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("請使用 Chrome 瀏覽器");
    const recognition = new SpeechRecognition();
    recognition.lang = "zh-TW";
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (e) => { setMood(e.results[0][0].transcript); };
    recognition.start();
  };

  const getAIResponse = () => {
    const m = mood.toLowerCase();
    if (!m) return "這幅畫代表了你在動盪中尋找寧靜的勇氣。";
    
    // 擴充版字庫
    if (m.includes("傷心") || m.includes("難過") || m.includes("哭") || m.includes("痛") || m.includes("孤單") || m.includes("失落") || m.includes("悲傷") || m.includes("憂鬱")) {
      return "我聽見了你內心的雨聲。請記得，眼淚是洗滌心靈的泉水。在畫作的深色調中，始終隱藏著溫暖的光點。";
    }
    if (m.includes("累") || m.includes("壓力") || m.includes("煩") || m.includes("燥") || m.includes("崩潰") || m.includes("重") || m.includes("撐") || m.includes("辛苦")) {
      return "看來你最近承載了許多重量。這幅畫希望能為你分擔負荷，帶來片刻的寧靜與釋放。";
    } 
    if (m.includes("開心") || m.includes("高興") || m.includes("棒") || m.includes("喜") || m.includes("好運") || m.includes("爽") || m.includes("愛") || m.includes("幸運") || m.includes("快樂")) {
      return "你的聲音充滿了閃耀的色彩！這股正能量正透過亮麗的線條舞動著，請務必記住這一刻的喜悅。";
    }
    if (m.includes("舒服") || m.includes("安靜") || m.includes("放鬆") || m.includes("平靜") || m.includes("順利") || m.includes("爽快")) {
      return "我感受到了你內心的祥和。這幅畫使用了柔和的漸層，記錄這份難得的悠閒。請繼續沉浸其中。";
    }
    return "透過感官的頻率轉化，你的情緒已凝結成這份獨一無二的藝術。這正是你當下最真實的寫照。";
  };

  return (
    <main className={`min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br transition-all duration-1000 ${
      step === 1 ? "from-slate-900 to-black" : 
      step === 2 ? "from-indigo-900 to-slate-900" :
      step === 3 ? "from-purple-900 to-indigo-950" : "from-pink-900 to-fuchsia-950"
    }`}>
      
      <div className="fixed top-10 w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className={`h-full bg-cyan-400 ${step === 2 ? 'transition-all duration-[15000ms] ease-linear' : 'transition-all duration-500'}`} 
          style={{ width: step === 1 ? '25%' : step === 2 ? '75%' : '100%' }}
        ></div>
      </div>

      <div className="max-w-md w-full text-center space-y-8">
        
        {step === 1 && (
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-white tracking-tighter italic">PRISM</h1>
            <div className="relative">
              <textarea 
                className="w-full h-40 p-5 bg-white/5 border border-white/10 rounded-3xl text-white outline-none resize-none focus:ring-1 focus:ring-cyan-500"
                placeholder="說說你的心情..."
                value={mood}
                onChange={(e) => setMood(e.target.value)}
              />
              <button onClick={startListening} className={`absolute bottom-4 right-4 p-4 rounded-full transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'bg-cyan-600'}`}>
                {isListening ? "🛑" : "🎙️"}
              </button>
            </div>
            <button onClick={() => setStep(2)} className="w-full py-4 bg-white text-black font-black rounded-full shadow-2xl">
              開始情緒轉化
            </button>
          </div>
        )}

        {/* --- 修正 Step 2 錯誤的部分 --- */}
        {step === 2 && (
          <div className="space-y-8">
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <div className="text-left font-mono text-[10px] space-y-3 bg-black/40 p-6 rounded-2xl border border-white/5 shadow-2xl min-h-[140px]">
              <p className="text-cyan-400">{" >> "} 初始化情緒模組... [OK]</p>
              {loadingText >= 1 && <p className="text-cyan-400">{" >> "} 擷取語音聲譜特徵... [DONE]</p>}
              {loadingText >= 2 && <p className="text-fuchsia-400">{" >> "} 轉化提示詞: "{mood.substring(0,5)}..."</p>}
              {loadingText >= 3 && <p className="text-white animate-pulse">{" >> "} 渲染專屬藝術空間中...</p>}
            </div>
            <h2 className="text-white text-lg font-light tracking-widest text-center">AI 深度運算中</h2>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in zoom-in">
            <h1 className="text-2xl font-bold text-white">藝術已生成</h1>
            <div className="aspect-square bg-gradient-to-tr from-cyan-500 to-fuchsia-600 rounded-3xl shadow-2xl flex items-center justify-center">
               <span className="text-white font-bold tracking-widest">GENERATED ART</span>
            </div>
            <button onClick={() => setStep(4)} className="w-full py-4 border border-white/20 text-white rounded-full">
              進入沉浸解析
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 animate-in slide-in-from-bottom">
            <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-3xl rounded-[2.5rem]">
               <p className="text-xl italic text-white leading-relaxed">"{getAIResponse()}"</p>
            </div>
            <button onClick={() => speak(getAIResponse())} className="px-8 py-4 bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/30 flex items-center mx-auto gap-3">
              <span>🔊</span> 聽取心靈導讀
            </button>
            <button onClick={() => {setStep(1); setMood("");}} className="text-gray-500 hover:text-white text-xs">— 重新啟動 —</button>
          </div>
        )}

      </div>
    </main>
  );
}