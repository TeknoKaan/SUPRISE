import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, GraduationCap, BookOpen, Calendar, Send, MessageCircle, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    setIsOpened(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FF69B4', '#87CEEB', '#FFD700']
    });
  };

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim() || isAiLoading) return;

    setIsAiLoading(true);
    setAiResponse('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: aiInput,
        config: {
          systemInstruction: "Sen Kaan Menemencioğlu'nun ödev yapan yapay zekasısın. Her cevabına mutlaka 'Merhaba ben Kaan Menemencioğlu'nun ödev yapan yapay zekasıyım' diyerek başlamalısın. Türkçe dil bilgisi, edebiyat ve kompozisyon konularında öğrencilere yardımcı olmalısın. Cevapların nazik, eğitici ve Türkçe olmalı.",
        }
      });
      setAiResponse(response.text || 'Üzgünüm, bir hata oluştu.');
    } catch (error) {
      console.error(error);
      setAiResponse('Bir hata oluştu, lütfen tekrar deneyin.');
    } finally {
      setIsAiLoading(false);
    }
  };

  useEffect(() => {
    if (aiResponse) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiResponse]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="gift-screen"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
            className="flex flex-col items-center gap-8 cursor-pointer"
            onClick={handleOpen}
          >
            <motion.div
              animate={{ 
                rotate: [0, -5, 5, -5, 5, 0],
                y: [0, -10, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <div className="w-48 h-48 bg-gold rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                <div className="absolute top-1/2 left-0 w-full h-4 bg-red-500 -translate-y-1/2" />
                <div className="absolute top-0 left-1/2 w-4 h-full bg-red-500 -translate-x-1/2" />
                <Gift className="w-20 h-20 text-white relative z-10" />
              </div>
              <motion.div 
                className="absolute -top-6 left-1/2 -translate-x-1/2"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="w-12 h-12 text-red-500 fill-red-500" />
              </motion.div>
            </motion.div>
            
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-serif italic text-gray-700">Sizin için bir hediye var...</h2>
              <p className="text-sm text-gray-400 uppercase tracking-widest animate-pulse">Açmak için dokunun</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content-screen"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl px-6 py-12 md:py-24 space-y-20"
          >
            {/* Hero Section */}
            <header className="text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="inline-block p-4 bg-gold/10 rounded-full mb-4"
              >
                <Sparkles className="w-12 h-12 text-gold" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-gray-900 leading-tight">
                İyi ki Doğdunuz <br />
                <span className="text-gold italic font-serif">Damla Hocam!</span>
              </h1>
              
              <div className="flex items-center justify-center gap-3 text-gray-500 font-serif italic text-xl">
                <Calendar className="w-5 h-5" />
                <span>21 Nisan</span>
              </div>
            </header>

            {/* Career Section */}
            <section className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gold/20 hidden md:block" />
              <div className="space-y-12">
                <div className="flex items-center gap-4">
                  <GraduationCap className="w-8 h-8 text-gold" />
                  <h2 className="text-3xl font-display font-semibold">Kariyer Yolculuğu</h2>
                </div>
                
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-6 font-serif text-lg leading-relaxed text-gray-700">
                    <p>
                      <span className="font-bold text-gray-900">Damla Metin Doğan</span>, İstanbul Üniversitesi Türk Dili ve Edebiyatı Bölümü’nden mezun olduktan sonra, İstanbul Üniversitesi Eğitim Fakültesi’nde de pedagojik formasyon eğitimini tamamlamıştır.
                    </p>
                    <p>
                      Eğitimde Yaratıcı Drama Sertifikasına sahip olan öğretmenimiz, 2023 yılında Bahçeşehir Üniversitesi’nde Eğitsel Tasarım ve Değerlendirme alanında yüksek lisans çalışmasını bitirmiştir.
                    </p>
                  </div>
                  
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        Meslek hayatına devlet okullarında başladıktan sonra Fen Bilimleri Eğitim Kurumları ve Bahçeşehir Koleji’nde devam etmiştir.
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-gold/10 rounded-lg">
                        <Heart className="w-6 h-6 text-gold" />
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        2023 yılından beri <span className="font-semibold text-gray-900">ide</span> öğrencilerine ana dil dersi temel beceri ve kazanımlarına ulaşmada üst düzey performans göstermeleri için destek olmaktadır.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quote/Message Section */}
            <section className="text-center py-12 border-y border-gray-100">
              <p className="text-2xl font-serif italic text-gray-600 max-w-2xl mx-auto">
                "Ana dilimizi doğru ve etkili kullanabilmemiz için verdiğiniz emekler paha biçilemez. Yeni yaşınızda her şey gönlünüzce olsun."
              </p>
            </section>

            {/* AI Assistant Section */}
            <section className="space-y-8 bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-gold/20 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gold/10 rounded-2xl">
                  <MessageCircle className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold">Türkçe Ödev Asistanı</h2>
                  <p className="text-gray-500 font-serif italic">Yapay zeka ile Türkçe sorularınızı cevaplayın</p>
                </div>
              </div>

              <form onSubmit={handleAiSubmit} className="space-y-4">
                <div className="relative">
                  <textarea
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="Türkçe ödevinizle ilgili bir soru sorun... (Örn: 'Sıfat tamlaması nedir?')"
                    className="w-full p-4 pr-12 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all resize-none min-h-[100px] font-serif text-lg"
                    disabled={isAiLoading}
                  />
                  <button
                    type="submit"
                    disabled={isAiLoading || !aiInput.trim()}
                    className="absolute bottom-4 right-4 p-2 bg-gold text-white rounded-xl hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                  >
                    {isAiLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {aiResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-gold/5 rounded-2xl border border-gold/10 font-serif text-lg leading-relaxed text-gray-800 markdown-body"
                  >
                    <ReactMarkdown>{aiResponse}</ReactMarkdown>
                    <div ref={chatEndRef} />
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* Footer */}
            <footer className="text-center pt-12 pb-6 space-y-8 relative">
              <div className="flex justify-center gap-4">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                  >
                    <Heart className="w-6 h-6 text-red-400 fill-red-400" />
                  </motion.div>
                ))}
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-mono text-gray-400 tracking-widest uppercase">
                  Doğum Gününüz Kutlu Olsun
                </p>
              </div>

              {/* Signature */}
              <div className="pt-12 text-xs text-gray-400 font-mono text-right">
                <p>5C'nin isteğiyle Damla hocaya Kaan Menemencioğlu tarafından yapılmıştır.</p>
                <p>Tarih: 30.03.2026 Saat: 21.11.57</p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
