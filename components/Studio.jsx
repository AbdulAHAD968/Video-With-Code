'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Preview } from '@editframe/react';
import { Sparkles, Upload, Play, Download, Settings2, X } from 'lucide-react';

const VideoComposition = dynamic(() => import('./VideoComposition'), {
  ssr: false,
  loading: () => <div style={{ width: 1920, height: 1080, background: '#000814' }} />,
});

export default function Studio() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [videoData, setVideoData] = useState({
    title: 'AquaMind AI',
    subtitle: 'Water, intelligently delivered.',
    body: 'Predictive intelligence for global water distribution — smart pipelines, atmospheric harvesting, zero waste.',
    accentColor: '#1863dc',
    tagline: 'Water, intelligently delivered.',
    images: [],
  });

  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setVideoData(prev => ({ ...prev, ...data }));
    } catch (error) {
      console.error('Generation failed:', error);
      showToast('Generation failed. Check your API key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setIsUploading(true);

    try {
      const uploads = await Promise.all(files.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const { url } = await res.json();
        return url;
      }));

      setVideoData(prev => ({
        ...prev,
        images: [...(prev.images || []), ...uploads].slice(0, 5),
      }));
    } catch (error) {
      console.error('Upload failed:', error);
      showToast('Upload failed. Check Cloudinary config.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const removeImage = (index) => {
    setVideoData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleRender = async () => {
    showToast('Starting render… this takes 1–2 minutes.');
    try {
      const res = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(videoData),
      });
      const result = await res.json();
      if (result.success) {
        showToast('Render complete! Opening video…');
        window.open(result.url, '_blank');
      } else {
        showToast(`Render failed: ${result.error}`);
      }
    } catch (error) {
      console.error('Render failed:', error);
      showToast('Render failed. Check terminal for errors.');
    }
  };

  return (
    <div className="flex h-screen bg-white font-sans text-[#212121]">
      {toast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-[#17171c] text-white rounded-full shadow-2xl text-sm max-w-md text-center">
          {toast}
        </div>
      )}

      {/* ── Sidebar ── */}
      <div className="w-112.5 border-r border-[#eeece7] flex flex-col bg-white">
        <div className="p-10 border-b border-[#eeece7] flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tighter">VIDEO <span className="text-[#75758a] font-normal">STUDIO</span></h1>
          <div className="px-3 py-1 bg-[#edfce9] text-[#003c33] rounded-full text-[10px] font-mono tracking-widest uppercase">AI v2.0</div>
        </div>

        <div className="flex-1 overflow-y-auto px-10 py-8 space-y-12">

          {/* Intelligence */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="mono-label text-[#93939f]">Intelligence</h2>
              <Sparkles size={14} className="text-[#1863dc]" />
            </div>
            <div className="group relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your video… e.g. 'Cinematic product launch for AquaMind AI, an AI water distribution system'"
                className="w-full h-40 p-6 bg-[#f7f7f7] border border-transparent rounded-2xl text-base focus:bg-white focus:border-[#17171c] transition-all outline-none resize-none placeholder:text-[#93939f]"
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="absolute bottom-4 right-4 px-6 py-2 bg-[#17171c] text-white rounded-full text-sm font-medium hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center gap-2"
              >
                {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Sparkles size={14} />}
                Generate
              </button>
            </div>
          </section>

          {/* Editorial */}
          <section className="space-y-8">
            <h2 className="mono-label text-[#93939f]">Editorial</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#93939f]">Brand / Title</label>
                <input
                  type="text"
                  value={videoData.title}
                  onChange={(e) => setVideoData(p => ({ ...p, title: e.target.value }))}
                  className="w-full pb-2 bg-transparent border-b border-[#eeece7] text-xl font-medium outline-none focus:border-[#17171c] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#93939f]">Headline / Tagline</label>
                <input
                  type="text"
                  value={videoData.subtitle}
                  onChange={(e) => setVideoData(p => ({ ...p, subtitle: e.target.value }))}
                  className="w-full pb-2 bg-transparent border-b border-[#eeece7] text-base outline-none focus:border-[#17171c] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#93939f]">Body Copy</label>
                <textarea
                  value={videoData.body}
                  onChange={(e) => setVideoData(p => ({ ...p, body: e.target.value }))}
                  rows={3}
                  className="w-full p-0 bg-transparent border-b border-[#eeece7] text-sm outline-none focus:border-[#17171c] transition-colors resize-none leading-relaxed"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#93939f]">Accent Color</label>
                <div className="flex gap-3 flex-wrap">
                  {[
                    { name: 'Ocean',      color: '#0055cc' },
                    { name: 'Midnight',   color: '#17171c' },
                    { name: 'Emerald',    color: '#003c33' },
                    { name: 'Electric',   color: '#1863dc' },
                  ].map(theme => (
                    <button
                      key={theme.color}
                      onClick={() => setVideoData(p => ({ ...p, accentColor: theme.color }))}
                      className={`w-10 h-10 rounded-xl transition-all border-2 ${videoData.accentColor === theme.color ? 'border-[#17171c] scale-110 shadow-lg' : 'border-transparent opacity-60'}`}
                      style={{ backgroundColor: theme.color }}
                      title={theme.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Assets */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="mono-label text-[#93939f]">Assets <span className="text-[#93939f] normal-case font-normal">({(videoData.images || []).length}/5 scenes)</span></h2>
              {isUploading && <div className="text-[10px] text-[#1863dc] animate-pulse">Uploading…</div>}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {/* Upload slot */}
              {(videoData.images || []).length < 5 && (
                <label className="group relative flex flex-col items-center justify-center aspect-video bg-[#f7f7f7] border-2 border-dashed border-[#eeece7] rounded-xl cursor-pointer hover:bg-[#edfce9] hover:border-[#003c33] transition-all">
                  <Upload className="text-[#93939f] group-hover:text-[#003c33]" size={18} />
                  <span className="text-[9px] font-mono text-[#93939f] mt-1">Add images</span>
                  <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" multiple />
                </label>
              )}

              {/* Uploaded thumbnails */}
              {(videoData.images || []).map((url, i) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden border border-[#eeece7] group">
                  <img src={url} alt={`Scene ${i + 1}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[9px] text-white font-mono absolute bottom-1 left-2">Scene {i + 1}</span>
                    <button onClick={() => removeImage(i)} className="p-1 bg-white/20 rounded-full hover:bg-white/40 transition-colors">
                      <X size={12} className="text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-[#93939f] mt-3 font-mono">Upload up to 5 images. Each is used in a different scene.</p>
          </section>
        </div>

        <div className="p-10 bg-white border-t border-[#eeece7]">
          <button
            onClick={handleRender}
            className="w-full h-14 bg-[#17171c] text-white rounded-full flex items-center justify-center gap-3 font-semibold hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-black/10"
          >
            <Download size={20} />
            Render to MP4
          </button>
        </div>
      </div>

      {/* ── Preview Area ── */}
      <div className="flex-1 bg-[#f7f7f7] flex flex-col p-10">
        <div className="flex-1 relative flex items-center justify-center">
          <div className="relative w-full max-w-225 aspect-video bg-black rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] ring-1 ring-black/5 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-950 overflow-hidden">
              <div style={{ width: 1920, height: 1080, transform: 'scale(0.469)', transformOrigin: 'center center', flexShrink: 0 }}>
                <Preview>
                  <VideoComposition
                    key={JSON.stringify(videoData)}
                    data={videoData}
                  />
                </Preview>
              </div>
            </div>

            {/* Scene nav */}
            <div className="absolute bottom-4 inset-x-4 z-30 flex justify-center gap-2">
              {[
                { label: 'Cold Open', time: 0 },
                { label: 'Solution',  time: 8 },
                { label: 'Stats',     time: 18 },
                { label: 'Impact',    time: 30 },
                { label: 'Outro',     time: 39 },
              ].map((scene, i) => (
                <button
                  key={i}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-[10px] font-mono text-white border border-white/5 transition-all"
                  onClick={() => console.log(`Jump to ${scene.time}s`)}
                >
                  {scene.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-10">
          <div className="text-[12px] font-mono text-[#93939f]">00:00 / 45:00</div>
          <button
            className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
            onClick={() => showToast("Use the player's internal controls to play.")}
          >
            <Play size={24} fill="currentColor" />
          </button>
          <button className="p-2 text-[#93939f] hover:text-[#17171c] transition-colors">
            <Settings2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
