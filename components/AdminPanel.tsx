import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { FurnitureRequest, Product, RequestStatus, AppSettings, Category, BeforeAfterSet } from '../types';

interface AdminPanelProps {
  onClose: () => void;
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose, settings, setSettings }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'products' | 'transformations' | 'settings'>('requests');
  const [requests, setRequests] = useState<FurnitureRequest[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [transformations, setTransformations] = useState<BeforeAfterSet[]>([]);
  const [localSettings, setLocalSettings] = useState(settings);
  const [editingTransformation, setEditingTransformation] = useState<Partial<BeforeAfterSet> | null>(null);

  useEffect(() => {
    setRequests(StorageService.getRequests());
    setProducts(StorageService.getProducts());
    setTransformations(StorageService.getTransformations());
  }, []);

  const handleStatusChange = (id: string, status: RequestStatus) => {
    StorageService.updateRequestStatus(id, status);
    setRequests(StorageService.getRequests());
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveSettings(localSettings);
    setSettings(localSettings);
    alert('Settings updated successfully!');
  };

  const handleDeleteTransformation = (id: string) => {
    if (confirm('Delete this showcase?')) {
      StorageService.deleteTransformation(id);
      setTransformations(StorageService.getTransformations());
    }
  };

  const handleSaveTransformation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTransformation?.label || !editingTransformation?.beforeUrl || !editingTransformation?.afterUrl) return;

    const set: BeforeAfterSet = {
      id: editingTransformation.id || Math.random().toString(36).substr(2, 9),
      label: editingTransformation.label,
      beforeUrl: editingTransformation.beforeUrl,
      afterUrl: editingTransformation.afterUrl,
    };

    StorageService.saveTransformation(set);
    setTransformations(StorageService.getTransformations());
    setEditingTransformation(null);
  };

  const forwardToWhatsApp = (req: FurnitureRequest) => {
    const isEnt = req.isEnterprise;
    const header = isEnt ? `🏢 *VELLAS ENTERPRISE: NEW ORDER*` : `🛠️ *VELLAS FURNITURES: NEW ENQUIRY*`;
    
    let details = `----------------------------------\n`;
    if (isEnt) {
      details += `🏢 *Company:* ${req.companyName}\n👤 *Contact:* ${req.contactPerson}\n📦 *Qty:* ${req.quantity}\n`;
    } else {
      details += `👤 *Customer:* ${req.name}\n📍 *Loc:* ${req.location || 'N/A'}\n`;
    }
    details += `🛋️ *Type:* ${req.furnitureType}\n📝 *Details:* ${req.description}\n\n📞 *Call:* ${req.callNumber}\n----------------------------------\n_Sent from Vellas Admin Dashboard_`;

    const encoded = encodeURIComponent(`${header}\n${details}`);
    window.location.href = `https://wa.me/?text=${encoded}`;
  };

  return (
    <div className="fixed inset-0 bg-[#0A0F0D] z-[60] overflow-y-auto pb-20 animate-in slide-in-from-bottom duration-300 text-white no-scrollbar">
      <header className="sticky top-0 bg-brand-green/95 backdrop-blur-md px-6 py-4 flex justify-between items-center shadow-2xl border-b border-brand-gold/20 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center text-brand-green font-black shadow-inner border border-brand-gold/30">AD</div>
          <h2 className="text-xl font-black uppercase tracking-widest text-brand-gold">Boss Control</h2>
        </div>
        <button onClick={onClose} className="p-3 bg-brand-green border border-brand-gold/20 rounded-full text-brand-gold active:scale-90 transition-transform shadow-xl">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </header>

      <div className="flex bg-white/5 p-1.5 m-6 rounded-2xl border border-white/10 overflow-x-auto no-scrollbar gap-1">
        {[
          { id: 'requests', label: 'Inbox' },
          { id: 'transformations', label: 'Showcase' },
          { id: 'settings', label: 'Setup' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 min-w-[80px] py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === tab.id ? 'bg-brand-gold text-brand-green shadow-lg' : 'text-slate-500'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="px-6">
        {activeTab === 'requests' && (
          <div className="space-y-6">
            {requests.length === 0 ? (
              <div className="text-center py-20 opacity-30">
                <p className="font-black uppercase tracking-widest text-xs">No customer requests yet</p>
              </div>
            ) : (
              requests.map((req) => {
                const isEnt = req.isEnterprise;
                return (
                  <div 
                    key={req.id} 
                    className={`border rounded-[2.5rem] p-6 shadow-2xl relative overflow-hidden group transition-all duration-300 ${
                      isEnt 
                      ? 'bg-gradient-to-br from-brand-gold/20 to-brand-green/40 border-brand-gold shadow-[0_0_30px_rgba(197,160,89,0.1)]' 
                      : 'bg-white/5 border-white/5'
                    }`}
                  >
                    {/* Visual Decor for Enterprise */}
                    {isEnt && (
                      <div className="absolute -right-8 -top-8 text-brand-gold/5 pointer-events-none">
                        <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                      </div>
                    )}
                    
                    <div className={`absolute top-0 left-0 w-2 h-full ${isEnt ? 'bg-brand-gold shadow-[0_0_15px_#C5A059]' : 'bg-brand-gold/40'}`}></div>
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="max-w-[70%]">
                        {isEnt ? (
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 bg-brand-gold text-brand-green text-[7px] font-black uppercase rounded tracking-[0.2em] shadow-lg">Enterprise</span>
                              <span className="px-2 py-0.5 bg-brand-green text-brand-gold text-[7px] font-black uppercase rounded tracking-[0.2em] border border-brand-gold/30">Bulk Contract</span>
                            </div>
                            <h3 className="font-black text-xl text-brand-gold leading-tight">{req.companyName}</h3>
                            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                              {req.contactPerson}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <h3 className="font-black text-lg text-white group-hover:text-brand-gold transition-colors">{req.name}</h3>
                            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-1">{new Date(req.timestamp).toLocaleString()}</p>
                          </div>
                        )}
                      </div>
                      <select
                        value={req.status}
                        onChange={(e) => handleStatusChange(req.id, e.target.value as RequestStatus)}
                        className={`text-[9px] font-black border-2 rounded-xl px-3 py-2 bg-brand-green text-brand-gold outline-none shadow-xl cursor-pointer ${isEnt ? 'border-brand-gold animate-pulse' : 'border-brand-gold/20'}`}
                      >
                        {Object.values(RequestStatus).map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    
                    <div className="flex gap-2 mb-4 flex-wrap relative z-10">
                      <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-md ${isEnt ? 'bg-brand-green border border-brand-gold/30 text-brand-gold' : 'bg-brand-gold text-brand-green'}`}>{req.furnitureType}</span>
                      {req.quantity && (
                        <div className="flex items-center bg-brand-gold text-brand-green px-3 py-1 rounded-full shadow-lg border border-brand-gold/50">
                          <span className="text-[9px] font-black uppercase tracking-tighter">Units: {req.quantity}</span>
                        </div>
                      )}
                      {req.location && <span className="text-[9px] font-black bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full uppercase tracking-tighter border border-blue-500/20">{req.location}</span>}
                    </div>
                    
                    <div className="space-y-4 mb-6 relative z-10">
                      {req.description && req.description !== "[Voice Note Only]" && (
                        <p className={`text-sm p-6 rounded-[1.5rem] border leading-relaxed italic ${isEnt ? 'bg-black/50 border-brand-gold/20 text-slate-100' : 'bg-black/30 border-white/5 text-slate-400'}`}>
                           {isEnt && <span className="block text-[8px] font-black uppercase tracking-widest text-brand-gold/50 mb-2 not-italic">Project Specs:</span>}
                           "{req.description}"
                        </p>
                      )}
                      
                      {req.voiceRecording && (
                        <div className="bg-brand-gold/5 border border-brand-gold/20 p-5 rounded-[1.5rem] flex flex-col gap-3">
                          <span className="text-[9px] font-black text-brand-gold uppercase tracking-[0.2em] flex items-center gap-2">
                             <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-ping"></div>
                             Voice Note Attached
                          </span>
                          <audio controls className="w-full h-10 filter brightness-90 invert">
                            <source src={req.voiceRecording} type="audio/webm" />
                          </audio>
                        </div>
                      )}
                    </div>
                    
                    {req.photoUrls.length > 0 && (
                      <div className="flex gap-3 overflow-x-auto no-scrollbar mb-6 relative z-10 pb-2">
                        {req.photoUrls.map((url, i) => (
                          <div key={i} className="relative shrink-0 group/img">
                            <img src={url} className="w-32 h-32 object-cover rounded-2xl border border-white/10 shadow-lg group-hover/img:scale-105 transition-transform" alt="Job" />
                            <div className="absolute inset-0 bg-brand-gold/10 opacity-0 group-hover/img:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-3 gap-2 relative z-10">
                      <button onClick={() => forwardToWhatsApp(req)} className="bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-center py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-transform flex flex-col items-center justify-center gap-1 hover:bg-brand-gold hover:text-brand-green group/btn">
                        <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                        Share
                      </button>
                      <a href={`https://wa.me/${req.whatsapp.replace(/\+/g, '')}`} className="bg-green-600 text-white text-center py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-transform border-b-4 border-green-800 flex flex-col items-center justify-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.996-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.161 1.416 4.771 1.417 5.42 0 9.825-4.403 9.828-9.825.001-2.628-1.023-5.097-2.88-6.958s-4.332-2.88-6.953-2.88c-5.421 0-9.825 4.403-9.828 9.825-.001 1.745.469 3.447 1.357 4.916l-1.02 3.731 3.825-.996z" /></svg>
                        Chat
                      </a>
                      <a href={`tel:${req.callNumber}`} className="bg-brand-green text-brand-gold text-center py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest border border-brand-gold/30 shadow-xl active:scale-95 transition-transform border-b-4 border-brand-gold/10 flex flex-col items-center justify-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        Call
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'transformations' && (
          <div className="space-y-6">
            <button
              onClick={() => setEditingTransformation({ label: '', beforeUrl: '', afterUrl: '' })}
              className="w-full bg-brand-green border-2 border-dashed border-brand-gold/30 text-brand-gold py-8 rounded-[2rem] font-black uppercase tracking-[0.2em] flex flex-col items-center gap-3 shadow-2xl active:scale-95 transition-transform"
            >
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              </div>
              Add Gallery Showcase
            </button>
            
            <div className="grid grid-cols-1 gap-6 pb-20">
              {transformations.map(t => (
                <div key={t.id} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-5 flex gap-5 shadow-2xl items-center relative overflow-hidden">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-white/10 shrink-0">
                    <img src={t.afterUrl} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-brand-gold/10"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-white uppercase tracking-widest text-xs mb-1">{t.label}</h4>
                    <div className="flex gap-4 mt-3">
                      <button onClick={() => setEditingTransformation(t)} className="text-[10px] font-black text-brand-gold uppercase underline">Edit</button>
                      <button onClick={() => handleDeleteTransformation(t.id)} className="text-[10px] font-black text-red-500 uppercase underline">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-6 bg-white/5 p-8 rounded-[3rem] border border-white/5 shadow-2xl mb-20">
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-[0.2em]">WhatsApp Number</label>
                <input type="text" value={localSettings.whatsappNumber} onChange={(e) => setLocalSettings({...localSettings, whatsappNumber: e.target.value})} className="w-full border border-white/10 rounded-2xl p-4 bg-black/40 text-white focus:border-brand-gold outline-none font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-[0.2em]">Call Number</label>
                <input type="text" value={localSettings.callNumber} onChange={(e) => setLocalSettings({...localSettings, callNumber: e.target.value})} className="w-full border border-white/10 rounded-2xl p-4 bg-black/40 text-white focus:border-brand-gold outline-none font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-[0.2em]">Showroom Location</label>
                <textarea value={localSettings.businessLocation} onChange={(e) => setLocalSettings({...localSettings, businessLocation: e.target.value})} className="w-full border border-white/10 rounded-[1.5rem] p-4 bg-black/40 text-white focus:border-brand-gold outline-none font-bold h-24" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-[0.2em]">Admin Pin</label>
                <input type="password" value={localSettings.adminPassword} onChange={(e) => setLocalSettings({...localSettings, adminPassword: e.target.value})} className="w-full border border-white/10 rounded-2xl p-4 bg-black/40 text-white focus:border-brand-gold outline-none font-bold" />
              </div>
            </div>
            <button type="submit" className="w-full bg-brand-gold text-brand-green py-6 rounded-[2rem] font-black uppercase tracking-[0.3em] shadow-2xl border-b-4 border-amber-800 active:border-b-0 transition-all">
              Update Configuration
            </button>
          </form>
        )}
      </div>

      {editingTransformation && (
        <div className="fixed inset-0 bg-black/95 z-[70] flex items-center justify-center p-6 backdrop-blur-xl">
          <form onSubmit={handleSaveTransformation} className="bg-brand-green w-full max-w-sm rounded-[3rem] p-8 space-y-5 border border-brand-gold/20 shadow-[0_0_80px_rgba(0,0,0,1)]">
            <div className="text-center space-y-2 mb-6">
              <h3 className="text-xl font-black text-brand-gold uppercase tracking-widest">Setup Showcase</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Update your gallery view</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1 tracking-widest">Project Label</label>
                <input type="text" required value={editingTransformation.label} onChange={e => setEditingTransformation({...editingTransformation, label: e.target.value})} className="w-full border border-white/10 rounded-xl p-4 bg-black/30 outline-none focus:border-brand-gold transition-colors" placeholder="e.g. Vintage Chair Restore" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1 tracking-widest">Before Image URL</label>
                <input type="text" required value={editingTransformation.beforeUrl} onChange={e => setEditingTransformation({...editingTransformation, beforeUrl: e.target.value})} className="w-full border border-white/10 rounded-xl p-4 bg-black/30 outline-none focus:border-brand-gold transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-500 mb-1 tracking-widest">After Image URL</label>
                <input type="text" required value={editingTransformation.afterUrl} onChange={e => setEditingTransformation({...editingTransformation, afterUrl: e.target.value})} className="w-full border border-white/10 rounded-xl p-4 bg-black/30 outline-none focus:border-brand-gold transition-colors" />
              </div>
            </div>
            <div className="flex gap-4 pt-6">
              <button type="button" onClick={() => setEditingTransformation(null)} className="flex-1 py-4 text-slate-500 font-black uppercase tracking-widest text-[10px] active:scale-95 transition-transform">Discard</button>
              <button type="submit" className="flex-1 bg-brand-gold text-brand-green py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl active:scale-95 transition-transform">Save Now</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
