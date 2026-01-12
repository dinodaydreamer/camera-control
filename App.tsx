
import React, { useState, useMemo } from 'react';
import { CameraMovement, Language } from './types';
import { CAMERA_DATA } from './constants';
import { 
  Search, 
  Copy, 
  Languages, 
  Check, 
  ChevronUp, 
  Film, 
  Video, 
  Camera,
  Layers
} from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState<Language>('VI');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredData = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return CAMERA_DATA.filter(item => 
      item.name.toLowerCase().includes(q) || 
      item.descVi.toLowerCase().includes(q) || 
      item.descEn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-orange-500/30">
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-2 rounded-lg shadow-lg shadow-orange-500/20">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tighter text-white">
                  CAMERA <span className="text-orange-500">CONTROL</span> LIBRARY
                </h1>
                <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest hidden sm:block">
                  Cinematic Camera Movements & Angles
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder={lang === 'VI' ? "Tìm kiếm góc quay..." : "Search camera movements..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all text-white placeholder-zinc-600"
                />
              </div>
              
              <button
                onClick={() => setLang(prev => prev === 'VI' ? 'EN' : 'VI')}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-4 py-2 rounded-full text-sm font-semibold text-white transition-colors"
              >
                <Languages className="w-4 h-4 text-orange-500" />
                <span>{lang}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-zinc-500 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <Layers className="w-4 h-4 text-orange-500" />
            {filteredData.length} {lang === 'VI' ? 'Góc quay được tìm thấy' : 'Movements Found'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item) => (
            <div 
              key={item.id}
              className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all duration-300 flex flex-col shadow-lg hover:shadow-orange-500/5"
            >
              {/* Card Header */}
              <div className="px-6 py-4 bg-zinc-800/50 flex items-center justify-between border-b border-zinc-800 group-hover:bg-orange-500/5 transition-colors">
                <span className="text-zinc-600 font-mono text-sm font-bold">{item.id}</span>
                <h3 className="text-white font-extrabold text-sm tracking-wider uppercase flex-1 ml-4 group-hover:text-orange-400 transition-colors">
                  {item.name}
                </h3>
                <div className="bg-zinc-900 p-1.5 rounded-md border border-zinc-700">
                  <Camera className="w-3.5 h-3.5 text-zinc-500" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 space-y-4">
                <div className={`space-y-1 ${lang === 'EN' ? 'opacity-40 grayscale blur-[0.5px]' : ''} transition-all duration-300`}>
                  <p className="text-[10px] font-black text-orange-500/70 tracking-tighter uppercase mb-1">Vietnamese</p>
                  <p className="text-sm text-zinc-300 leading-relaxed font-medium">
                    {item.descVi}
                  </p>
                </div>
                
                <div className={`space-y-1 border-t border-zinc-800 pt-4 ${lang === 'VI' ? 'opacity-40 grayscale blur-[0.5px]' : ''} transition-all duration-300`}>
                  <p className="text-[10px] font-black text-blue-400/70 tracking-tighter uppercase mb-1">English</p>
                  <p className="text-sm text-zinc-400 leading-relaxed italic">
                    {item.descEn}
                  </p>
                </div>
              </div>

              {/* Card Footer / Copy Action */}
              <div className="p-4 bg-zinc-950/30 flex justify-end">
                <button
                  onClick={() => handleCopy(lang === 'VI' ? item.descVi : item.descEn, item.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-orange-500 hover:text-white rounded-lg text-xs font-bold text-zinc-300 transition-all"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      {lang === 'VI' ? 'Đã sao chép' : 'Copied'}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {lang === 'VI' ? 'Sao chép mô tả' : 'Copy Prompt'}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-20 bg-zinc-900/50 rounded-2xl border-2 border-dashed border-zinc-800">
            <Film className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500 text-lg font-medium">
              {lang === 'VI' ? 'Không tìm thấy kết quả nào phù hợp.' : 'No movements matching your search.'}
            </p>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-2xl shadow-orange-500/40 focus:outline-none focus:ring-4 focus:ring-orange-500/50 transition-all z-50 group"
      >
        <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
      </button>

      {/* Footer Info */}
      <footer className="mt-20 py-10 border-t border-zinc-900 text-center">
        <p className="text-zinc-600 text-xs font-bold tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Cinematic Camera Control Library • High-End Production Tool
        </p>
      </footer>
    </div>
  );
};

export default App;
