import React, { useState, useEffect, useRef } from 'react';
import { Tab, AppSettings, FurnitureRequest, Product, Category, RequestStatus, BeforeAfterSet } from './types';
import { StorageService } from './services/storage';
import { Navigation } from './components/Navigation';
import { AdminPanel } from './components/AdminPanel';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { EmailBackendService } from './services/email';
import { FURNITURE_TYPES } from './constants';

const COMPANY_LOGO = "https://i.postimg.cc/J4jhcwQV/d0e8a37739b867b6.png";

const FURNITURE_FACTS = [
  "The oldest chair in the world is over 4,500 years old, belonging to Queen Hetepheres I of Egypt.",
  "The word 'upholstery' comes from the Middle English word 'upholder,' who held up their goods.",
  "The first sofas appeared in ancient Egypt around 2000 BC, but they were reserved only for royalty.",
  "Mahogany became popular in the 1700s because it was resistant to wood-eating beetles.",
  "The average person spends about 26 years of their life sleeping on a bed.",
  "The most expensive chair ever sold, the 'Dragon's Chair', fetched $28 million at auction.",
  "In the 18th century, it was common for people to have 'portable' furniture that could be moved easily between rooms."
];

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [factIndex, setFactIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    setFactIndex(Math.floor(Math.random() * FURNITURE_FACTS.length));
    
    const factInterval = setInterval(() => {
      setFactIndex(prev => (prev + 1) % FURNITURE_FACTS.length);
    }, 5000);

    const timer = setTimeout(() => {
      setFade(false);
      setTimeout(onComplete, 500); 
    }, 10000);

    return () => {
      clearTimeout(timer);
      clearInterval(factInterval);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] bg-[#0A0F0D] flex flex-col items-center justify-center p-8 transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}>
      <div className="relative mb-12 animate-pulse">
        <div className="w-32 h-32 aspect-square bg-white rounded-full p-2 shadow-[0_0_50px_rgba(197,160,89,0.3)] border-2 border-brand-gold/40 flex items-center justify-center overflow-hidden">
          <img 
            src={COMPANY_LOGO} 
            alt="Vellas Furnitures" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute inset-0 rounded-full border border-brand-gold/20 scale-125 animate-ping opacity-20"></div>
      </div>

      <div className="text-center max-w-xs space-y-6">
        <div className="space-y-2">
          <h2 className="text-brand-gold font-black uppercase tracking-[0.3em] text-xs">Did you know?</h2>
          <div className="h-0.5 w-12 bg-brand-gold/30 mx-auto rounded-full"></div>
        </div>
        
        <div key={factIndex} className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <p className="text-slate-300 font-serif-elegant italic text-lg leading-relaxed min-h-[100px] flex items-center justify-center">
            "{FURNITURE_FACTS[factIndex]}"
          </p>
        </div>

        <div className="pt-8 flex justify-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

const QuoteGuide: React.FC<{ onDismiss: () => void }> = ({ onDismiss }) => (
  <div className="fixed inset-0 z-[80] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
    <div className="bg-brand-green border border-brand-gold/30 rounded-[3rem] w-full max-w-sm p-8 space-y-8 shadow-[0_0_80px_rgba(197,160,89,0.15)] relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl"></div>
      
      <div className="text-center space-y-2">
        <h3 className="text-xl font-black text-brand-gold uppercase tracking-[0.2em]">Quality Quote Guide</h3>
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">For the best estimate, please follow these steps</p>
      </div>

      <div className="space-y-6">
        <div className="flex items-start gap-5">
          <div className="w-10 h-10 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0 border border-brand-gold/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          </div>
          <div className="space-y-1">
            <h4 className="text-[11px] font-black text-white uppercase tracking-wider">Natural Lighting</h4>
            <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Take photos during the day. Clear lighting helps us see fabric textures and wood grain perfectly.</p>
          </div>
        </div>

        <div className="flex items-start gap-5">
          <div className="w-10 h-10 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0 border border-brand-gold/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
          </div>
          <div className="space-y-1">
            <h4 className="text-[11px] font-black text-white uppercase tracking-wider">Multiple Angles</h4>
            <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Capture the front, sides, and back of your furniture. We need to see the full structure of the piece.</p>
          </div>
        </div>

        <div className="flex items-start gap-5">
          <div className="w-10 h-10 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0 border border-brand-gold/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </div>
          <div className="space-y-1">
            <h4 className="text-[11px] font-black text-white uppercase tracking-wider">Detail the Damage</h4>
            <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Get close-up shots of any worn fabric, broken springs, or damaged frames for accuracy.</p>
          </div>
        </div>
      </div>

      <button 
        onClick={onDismiss}
        className="w-full py-5 bg-brand-gold text-brand-green rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs shadow-xl active:scale-95 transition-transform"
      >
        Start My Quote
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [previousTab, setPreviousTab] = useState<Tab>(Tab.HOME);
  const [settings, setSettings] = useState<AppSettings>(StorageService.getSettings());
  const [transformations, setTransformations] = useState<BeforeAfterSet[]>(StorageService.getTransformations());
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [lockUntil, setLockUntil] = useState<number | null>(null);
  const [showQuoteGuide, setShowQuoteGuide] = useState(false);
  
  const [formPhotos, setFormPhotos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProductsShaking, setIsProductsShaking] = useState(false);

  // Voice Recording & Playback State
  const [isRecording, setIsRecording] = useState(false);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [showVoiceHint, setShowVoiceHint] = useState(false);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Trigger guide when entering request tab
  useEffect(() => {
    if (activeTab === Tab.REQUEST) {
      setShowQuoteGuide(true);
    }
  }, [activeTab]);

  const handleLogoTouchEnd = () => {
    setTapCount(prev => {
      const next = prev + 1;
      if (next >= 7) {
        promptAdmin();
        return 0;
      }
      return next;
    });
    setTimeout(() => setTapCount(0), 3000);
  };

  const promptAdmin = () => {
    if (lockUntil && Date.now() < lockUntil) return;
    const pwd = prompt('Boss Access Code:');
    if (pwd === settings.adminPassword) {
      setIsAdminLoggedIn(true);
      setShowAdmin(true);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => setFormPhotos(prev => [...prev, reader.result as string].slice(0, 5));
      reader.readAsDataURL(file);
    });
  };

  // Voice Recording Logic
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => setAudioBase64(reader.result as string);
        reader.readAsDataURL(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setShowVoiceHint(true);
      setRecordingDuration(0);
      timerRef.current = window.setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
      
      setTimeout(() => setShowVoiceHint(false), 4000);
    } catch (err) {
      alert("Please allow microphone access to record voice notes.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setShowVoiceHint(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const deleteRecording = () => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current = null;
    }
    setAudioBase64(null);
    setRecordingDuration(0);
    setIsPreviewPlaying(false);
  };

  const togglePreviewPlayback = () => {
    if (!audioBase64) return;
    
    if (!previewAudioRef.current) {
      previewAudioRef.current = new Audio(audioBase64);
      previewAudioRef.current.onended = () => setIsPreviewPlaying(false);
    }

    if (isPreviewPlaying) {
      previewAudioRef.current.pause();
      setIsPreviewPlaying(false);
    } else {
      previewAudioRef.current.play();
      setIsPreviewPlaying(true);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const submitRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const description = formData.get('description') as string;

    if (!description && !audioBase64) {
      alert("Please provide either a text description or a voice recording.");
      return;
    }

    setIsSubmitting(true);
    
    const request: FurnitureRequest = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      name: formData.get('name') as string,
      whatsapp: formData.get('whatsapp') as string,
      callNumber: formData.get('callNumber') as string,
      location: formData.get('location') as string,
      furnitureType: formData.get('furnitureType') as string,
      description: description || "[Voice Note Only]",
      voiceRecording: audioBase64 || undefined,
      photoUrls: formPhotos,
      status: RequestStatus.NEW,
      emailStatus: 'PENDING'
    };

    StorageService.saveRequest(request);
    EmailBackendService.sendEnquiryNotification(request);

    await new Promise(r => setTimeout(r, 400));
    setIsSubmitting(false);
    
    alert('Request sent! We’ll contact you soon.');
    setActiveTab(Tab.HOME);
    setFormPhotos([]);
    setAudioBase64(null);
    setIsPreviewPlaying(false);
    if (previewAudioRef.current) previewAudioRef.current = null;
  };

  const triggerProductsShake = () => {
    setIsProductsShaking(true);
    setTimeout(() => setIsProductsShaking(false), 400);
  };

  const handleEnterpriseSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      entity: formData.get('entity') as string,
      contactPerson: formData.get('contactPerson') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      type: formData.get('type') as string,
      quantity: formData.get('quantity') as string,
      description: formData.get('description') as string,
    };

    // Save to Boss Admin Inbox as a unique entry
    const enterpriseReq: FurnitureRequest = {
      id: `ent-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      name: data.contactPerson, // Person to contact
      whatsapp: data.phone,
      callNumber: data.phone,
      furnitureType: data.type,
      description: data.description,
      photoUrls: [],
      status: RequestStatus.NEW,
      isEnterprise: true,
      companyName: data.entity,
      contactPerson: data.contactPerson,
      quantity: data.quantity,
      emailStatus: 'PENDING'
    };

    StorageService.saveRequest(enterpriseReq);

    const body = `Enterprise Order Request Details:
------------------------------------------
Company/Individual: ${data.entity}
Contact Person: ${data.contactPerson}
Email: ${data.email}
Phone/WhatsApp: ${data.phone}
Request Type: ${data.type}
Quantity: ${data.quantity}
Description: ${data.description}
------------------------------------------
Sent from Vellas Furnitures App`;

    const mailto = `mailto:phaltaktechnologies@gmail.com?subject=Enterprise Order Request – Vellas Furnitures&body=${encodeURIComponent(body)}`;
    
    alert('Your enterprise request has been recorded and will appear in our system. Please complete the action in your email app to notify us instantly.');
    window.location.href = mailto;
    setActiveTab(Tab.HOME);
  };

  const openEnterprise = () => {
    setPreviousTab(activeTab);
    setActiveTab(Tab.ENTERPRISE);
  };

  return (
    <div className="min-h-screen bg-[#0A0F0D]">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {showAdmin && isAdminLoggedIn && (
        <AdminPanel 
          settings={settings} 
          setSettings={setSettings} 
          onClose={() => {
            setShowAdmin(false);
            setTransformations(StorageService.getTransformations());
          }} 
        />
      )}

      {showQuoteGuide && (
        <QuoteGuide onDismiss={() => setShowQuoteGuide(false)} />
      )}

      <header className="sticky top-0 z-40 px-4 py-2 flex flex-row items-center justify-between shadow-2xl bg-brand-dark/95 backdrop-blur-xl border-b border-white/5 h-16">
        <div onClick={handleLogoTouchEnd} className="relative group cursor-pointer flex items-center gap-3">
          <div className="w-12 h-12 aspect-square bg-white rounded-full p-1 shadow-lg border border-brand-gold/40 active:scale-95 transition-transform duration-75 overflow-hidden flex items-center justify-center">
            <img 
              src={COMPANY_LOGO} 
              alt="Vellas Furnitures" 
              className="w-full h-full object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<div class="text-[#1B3022] font-black text-xl">V</div>';
              }}
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-[11px] font-black tracking-[0.1em] uppercase text-[#C5A059] leading-none mb-0.5">
              Vellas Furnitures
            </h1>
            <p className="font-serif-elegant italic text-[#C5A059]/70 text-[8px] tracking-wider leading-none">Upholstery & Custom Services</p>
          </div>
        </div>
        
        <button 
          onClick={() => setActiveTab(Tab.REQUEST)}
          className="bg-brand-gold/10 border border-brand-gold/30 px-3 py-1.5 rounded-full text-brand-gold text-[8px] font-black uppercase tracking-widest active:scale-90 transition-transform"
        >
          Quote
        </button>
      </header>

      <main className={`max-w-md mx-auto px-5 py-6 pb-32 transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {activeTab === Tab.HOME && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <section className="space-y-8">
              <div className="text-center">
                <h2 className="text-lg font-black uppercase tracking-[0.3em] text-brand-gold">Masterpieces</h2>
                <p className="font-serif-elegant italic text-slate-500 text-[11px]">Vision to Reality</p>
              </div>
              
              <div className="space-y-12">
                {transformations.map((set) => (
                  <BeforeAfterSlider 
                    key={set.id} 
                    set={set} 
                    onCtaClick={() => setActiveTab(Tab.REQUEST)}
                  />
                ))}
              </div>
            </section>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setActiveTab(Tab.REQUEST)} 
                  className="bg-brand-green text-white p-6 rounded-[2rem] flex flex-col items-center justify-center gap-4 shadow-xl active:scale-95 transition-all duration-75 border border-brand-gold/20 group relative overflow-hidden h-40"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-10 h-10 bg-brand-gold/10 rounded-xl flex items-center justify-center relative">
                    <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </div>
                  <span className="font-black text-[10px] uppercase tracking-[0.2em] text-center">Request Quote</span>
                </button>
                
                <button 
                  onClick={triggerProductsShake}
                  className={`bg-white/5 p-6 rounded-[2rem] flex flex-col items-center justify-center gap-4 shadow-md border border-white/10 relative opacity-40 cursor-not-allowed transition-all duration-75 h-40 ${isProductsShaking ? 'animate-shake' : 'active:scale-95'}`}
                >
                  <div className="absolute top-3 right-3 bg-brand-gold/20 text-brand-gold text-[6px] font-black uppercase px-2 py-0.5 rounded-full border border-brand-gold/30 tracking-widest">Soon</div>
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-brand-gold/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  </div>
                  <span className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-700">Browse Shop</span>
                </button>
              </div>

              {/* Enterprise Button */}
              <button 
                onClick={openEnterprise}
                className="w-full bg-brand-gold/5 border border-brand-gold/30 p-6 rounded-[2rem] flex items-center justify-between shadow-lg active:scale-[0.98] transition-all duration-75 group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold shadow-inner border border-brand-gold/20">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div className="text-left">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.15em] text-brand-gold">Enterprise & Bulk</h4>
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Hotels • Offices • Lodges</p>
                  </div>
                </div>
                <svg className="w-5 h-5 text-brand-gold/40 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        )}

        {activeTab === Tab.REQUEST && (
          <div className="space-y-8 animate-in slide-in-from-right duration-200 pb-64">
            <div className="text-center">
              <h2 className="text-2xl font-black uppercase text-brand-gold mb-1 tracking-wider">Request Quote</h2>
              <p className="font-serif-elegant italic text-slate-500 text-[11px] text-center">Excellence is in the details</p>
            </div>
            
            <form onSubmit={submitRequest} className="space-y-10">
              <div className="space-y-4">
                <label className="text-[9px] font-black uppercase text-slate-500 tracking-[0.2em] block text-center sm:text-left">Project Gallery (Max 5)</label>
                <div className="flex gap-4 flex-wrap justify-center sm:justify-start">
                  {formPhotos.map((p, i) => (
                    <div key={i} className="relative w-24 h-24 aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                      <img src={p} className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setFormPhotos(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-0 right-0 bg-red-600 text-white p-2 rounded-bl-2xl shadow-lg active:scale-75 transition-all duration-75"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </div>
                  ))}
                  {formPhotos.length < 5 && (
                    <div className="flex gap-4">
                      <label className="w-full max-w-[120px] h-24 aspect-square border-2 border-dashed border-brand-gold/20 rounded-3xl flex flex-col items-center justify-center cursor-pointer text-brand-gold/40 bg-white/5 active:scale-95 active:bg-white/10 transition-all duration-75 shadow-lg">
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span className="text-[8px] font-black uppercase tracking-tighter">Add Photo</span>
                        <input type="file" className="hidden" accept="image/*" multiple onChange={handlePhotoUpload} />
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Type of Piece</label>
                <div className="relative">
                  <select name="furnitureType" required className="w-full border border-white/10 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all outline-none font-bold text-sm appearance-none cursor-pointer">
                    {FURNITURE_TYPES.map(t => <option key={t} value={t} className="text-slate-900 bg-white">{t}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest text-center block">Vision & Details</label>
                  <textarea name="description" placeholder="Describe what you'd like us to create or repair..." className="w-full border border-white/10 rounded-[2rem] p-6 min-h-[160px] bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none text-sm font-medium shadow-inner placeholder:text-slate-600"></textarea>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <div className="flex-1 h-px bg-white/10"></div>
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Or record a voice note</span>
                  <div className="flex-1 h-px bg-white/10"></div>
                </div>

                <div className="relative flex flex-col items-center gap-4 bg-white/5 p-8 rounded-[3rem] border border-white/5 shadow-inner overflow-hidden">
                  {showVoiceHint && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                      <div className="bg-brand-gold text-brand-green text-[10px] font-black px-4 py-2 rounded-full shadow-2xl uppercase tracking-widest">
                        Your voice must be clear for clarity
                      </div>
                    </div>
                  )}

                  {!audioBase64 ? (
                    <button 
                      type="button" 
                      onClick={isRecording ? stopRecording : startRecording}
                      className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-75 ${isRecording ? 'bg-red-600 animate-pulse scale-110 shadow-[0_0_20px_rgba(220,38,38,0.5)]' : 'bg-brand-gold text-brand-green shadow-lg active:scale-95 active:brightness-110'}`}
                    >
                      {isRecording ? (
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h12v12H6z" /></svg>
                      ) : (
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
                      )}
                    </button>
                  ) : (
                    <div className="flex items-center gap-6 w-full animate-in zoom-in-95 duration-150">
                      <button 
                        type="button" 
                        onClick={togglePreviewPlayback}
                        className="flex-1 bg-brand-gold text-brand-green p-4 rounded-2xl flex items-center gap-4 active:scale-95 transition-all shadow-lg"
                      >
                        <div className={`w-10 h-10 bg-brand-green/10 rounded-full flex items-center justify-center`}>
                          {isPreviewPlaying ? (
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                          ) : (
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                          )}
                        </div>
                        <div className="flex flex-col items-start">
                          <span className="font-black text-xs uppercase tracking-widest">{isPreviewPlaying ? 'Playing...' : 'Listen Back'}</span>
                          <span className="opacity-70 font-bold text-[10px]">{formatDuration(recordingDuration)}</span>
                        </div>
                        <div className="flex-1 h-1 bg-brand-green/20 rounded-full overflow-hidden">
                           <div className={`h-full bg-brand-green ${isPreviewPlaying ? 'w-full transition-all duration-[2000ms] linear' : 'w-0'}`}></div>
                        </div>
                      </button>
                      
                      <button 
                        type="button" 
                        onClick={deleteRecording} 
                        className="w-12 h-12 rounded-full border border-red-500/30 flex flex-col items-center justify-center text-red-500 active:scale-75 active:bg-red-500/10 transition-all duration-75 shrink-0"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        <span className="text-[7px] font-black uppercase mt-1">Redo</span>
                      </button>
                    </div>
                  )}
                  {isRecording && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{formatDuration(recordingDuration)} — Recording...</p>}
                  {!isRecording && !audioBase64 && <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tap to start recording</p>}
                </div>
              </div>

              <div className="space-y-5 p-8 rounded-[3rem] bg-white/5 border border-white/5 shadow-2xl backdrop-blur-sm">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Client Name</label>
                  <input type="text" name="name" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none shadow-inner" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">WhatsApp</label>
                    <input type="tel" name="whatsapp" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none shadow-inner" placeholder="+263..." />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Call Number</label>
                    <input type="tel" name="callNumber" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none shadow-inner" placeholder="07..." />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Location / Neighborhood</label>
                  <input type="text" name="location" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none shadow-inner" placeholder="e.g. Masasa, Borrowdale..." />
                </div>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-7 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-white shadow-2xl transition-all duration-75 border-b-[6px] active:translate-y-1 active:border-b-0 active:scale-95 bg-brand-green border-brand-gold hover:brightness-110">
                {isSubmitting ? 'Sending Request...' : 'Submit Request'}
              </button>
            </form>
          </div>
        )}

        {activeTab === Tab.PRODUCTS && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-10 animate-in zoom-in-95 duration-200 px-6">
            <div className="relative w-48 h-48 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-gold/10 blur-[60px] rounded-full animate-pulse"></div>
              <div className="w-32 h-32 aspect-square bg-white/5 border-2 border-dashed border-brand-gold/30 rounded-full flex items-center justify-center relative z-10">
                <svg className="w-16 h-16 text-brand-gold opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-brand-gold uppercase tracking-[0.3em] font-serif-elegant">Gallery</h2>
                <div className="h-1 w-12 bg-brand-gold/30 mx-auto rounded-full"></div>
              </div>
              
              <div className="space-y-4">
                <span className="inline-block px-5 py-2 bg-brand-gold/10 border border-brand-gold/20 rounded-full text-brand-gold text-[10px] font-black uppercase tracking-[0.2em]">Coming Soon</span>
                <p className="text-slate-400 text-xs font-medium leading-relaxed max-w-[280px] mx-auto opacity-70">
                  We are currently handcrafting our exclusive furniture collection. Stay tuned for our upcoming retail launch.
                </p>
              </div>

              <button 
                onClick={openEnterprise}
                className="group flex items-center gap-3 text-[10px] font-black text-brand-gold uppercase tracking-[0.2em] border-b border-brand-gold/20 pb-1 mx-auto active:scale-95 transition-all duration-75"
              >
                Inquire for custom jobs <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        )}

        {activeTab === Tab.ABOUT && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-12 animate-in slide-in-from-bottom-2 duration-300 px-6">
            <div className="space-y-6">
              <div className="w-20 h-20 aspect-square bg-brand-gold/5 rounded-3xl rotate-45 mx-auto flex items-center justify-center border border-brand-gold/20">
                <svg className="w-10 h-10 text-brand-gold -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-brand-gold uppercase tracking-[0.3em] font-serif-elegant">About Us</h2>
                <p className="text-brand-gold/50 text-[10px] font-black uppercase tracking-[0.4em]">Zimbabwe's Finest</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 blur-2xl rounded-full -mr-10 -mt-10"></div>
              <div className="space-y-4">
                <span className="text-brand-gold text-[11px] font-black uppercase tracking-[0.3em]">Excellence Defined</span>
                <p className="text-slate-300 text-sm font-medium leading-relaxed">
                  Vellas Furnitures is a proudly Zimbabwean company dedicated to the art of fine upholstery and custom furniture design. We believe every piece of furniture has a story, and our goal is to help you tell it beautifully.
                </p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                  From traditional restoration to contemporary masterpieces, we bring decades of expertise to your home or office.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === Tab.CONTACT && (
          <div className="space-y-10 animate-in slide-in-from-right duration-200">
            <h2 className="text-3xl font-black uppercase text-brand-gold text-center tracking-widest">Contact</h2>
            <div className="p-10 rounded-[4rem] text-center shadow-2xl border border-white/5 bg-brand-green/10 backdrop-blur-xl flex flex-col items-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-brand-gold via-brand-green to-brand-gold opacity-50"></div>
              <div className="w-24 h-24 aspect-square bg-white rounded-full flex items-center justify-center mb-10 shadow-2xl border-2 border-brand-gold/30 overflow-hidden">
                <img src={COMPANY_LOGO} className="w-full h-full object-contain p-2" onError={e => (e.target as HTMLImageElement).style.display='none'} />
              </div>
              <h3 className="text-2xl font-black mb-3 text-brand-gold">Our Showroom</h3>
              <p className="mb-12 text-[13px] font-bold text-slate-300 tracking-wide leading-relaxed text-center">{settings.businessLocation}</p>
              
              <div className="w-full space-y-5 px-4">
                <a href={`https://wa.me/${settings.whatsappNumber.replace(/\+/g, '')}`} className="w-full bg-green-600 text-white py-5 px-6 rounded-[2.5rem] font-black uppercase tracking-[0.15em] text-[11px] flex items-center gap-4 shadow-xl active:scale-95 transition-all duration-75 border-b-4 border-green-800">
                  <div className="w-10 h-10 aspect-square bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.996-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.161 1.416 4.771 1.417 5.42 0 9.825-4.403 9.828-9.825.001-2.628-1.023-5.097-2.88-6.958s-4.332-2.88-6.953-2.88c-5.421 0-9.825 4.403-9.828 9.825-.001 1.745.469 3.447 1.357 4.916l-1.02 3.731 3.825-.996z" /></svg>
                  </div>
                  <span className="text-center flex-1">WhatsApp Consultation</span>
                </a>
                <a href={`tel:${settings.callNumber}`} className="w-full bg-brand-green text-brand-gold py-5 px-6 rounded-[2.5rem] font-black uppercase tracking-[0.15em] text-[11px] flex items-center gap-4 shadow-xl active:scale-95 transition-all duration-75 border border-brand-gold/30 border-b-4 border-brand-gold/20">
                  <div className="w-10 h-10 aspect-square bg-brand-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <span className="text-center flex-1">Call Showroom</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === Tab.ENTERPRISE && (
          <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between mb-4">
              <button 
                onClick={() => setActiveTab(previousTab)}
                className="p-3 bg-white/5 rounded-full text-brand-gold active:scale-75 transition-all duration-75 border border-white/10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <h2 className="text-xl font-black uppercase text-brand-gold tracking-widest text-right">Enterprise</h2>
            </div>
            
            <div className="bg-brand-green/20 p-8 rounded-[3rem] border border-brand-gold/10 text-center space-y-4 mb-8">
              <div className="w-16 h-16 aspect-square bg-brand-gold/10 rounded-2xl mx-auto flex items-center justify-center text-brand-gold">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <p className="text-[13px] font-bold text-slate-300 leading-relaxed tracking-wide">
                For bulk orders, commercial projects, or large-scale upholstery and furniture supply, please submit your request below.
              </p>
            </div>

            <form onSubmit={handleEnterpriseSubmit} className="space-y-6">
              <div className="space-y-4 p-8 rounded-[3rem] bg-white/5 border border-white/5 shadow-2xl">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Company / Entity Name</label>
                  <input type="text" name="entity" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Contact Person</label>
                  <input type="text" name="contactPerson" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Email Address</label>
                  <input type="email" name="email" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Phone / WhatsApp</label>
                  <input type="tel" name="phone" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none" placeholder="+263..." />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Project Type</label>
                  <select name="type" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-slate-900 outline-none font-bold">
                    <option value="Bulk Upholstery">Bulk Upholstery</option>
                    <option value="Office Furniture">Office Furniture</option>
                    <option value="Hotel / Lodge Furniture">Hotel / Lodge Furniture</option>
                    <option value="Custom Manufacturing">Custom Manufacturing</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Estimated Quantity</label>
                  <input type="number" name="quantity" required className="w-full border border-white/5 rounded-2xl p-4 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none" min="1" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Description of Requirements</label>
                  <textarea name="description" required className="w-full border border-white/5 rounded-[2rem] p-5 bg-white/5 text-white focus:border-brand-gold transition-all duration-75 outline-none min-h-[120px]" placeholder="Specific details about your project..."></textarea>
                </div>
              </div>

              <button type="submit" className="w-full py-7 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-white shadow-2xl transition-all border-b-[6px] active:translate-y-1 active:border-b-0 bg-brand-green border-brand-gold flex items-center justify-center gap-3 active:scale-95 duration-75">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" /></svg>
                Send via Email
              </button>
            </form>
          </div>
        )}
      </main>

      {!isLoading && <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />}
    </div>
  );
};

export default App;