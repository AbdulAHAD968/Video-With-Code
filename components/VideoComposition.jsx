'use client';

import React, { useEffect } from 'react';
import { Timegroup, Text, Image as EFImage } from '@editframe/react';

const KEYFRAMES = `
@keyframes efFadeUp {
  from { opacity: 0; transform: translateY(52px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes efFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes efSlideLeft {
  from { opacity: 0; transform: translateX(-64px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes efScaleReveal {
  from { opacity: 0; transform: scale(0.91); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes efBarFill {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes efPulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.35; }
}
`;

const E = 'cubic-bezier(0.16, 1, 0.3, 1)';
const anim = (name, dur, delay) => `${name} ${dur} ${E} ${delay} both`;

const DEFAULT_DATA = {
  title: 'AquaMind AI',
  subtitle: 'Water, intelligently delivered.',
  body: 'Predictive intelligence for global water distribution — smart pipelines, atmospheric harvesting, zero waste.',
  accentColor: '#0055cc',
  tagline: 'Water, intelligently delivered.',
  images: [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920&h=1080',
  ],
};

const VideoComposition = ({ data }) => {
  const d = { ...DEFAULT_DATA, ...data };
  const { title, subtitle, body, accentColor, tagline } = d;
  const images = (d.images?.length ? d.images : d.imageUrl ? [d.imageUrl] : DEFAULT_DATA.images);
  const img = (i) => images[i % images.length];
  const cta = tagline || subtitle;

  useEffect(() => {
    const s = document.createElement('style');
    s.textContent = KEYFRAMES;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  return (
    <Timegroup mode="sequence" style={{ width: 1920, height: 1080, overflow: 'hidden', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}>

      {/* ── Scene 1: Cold Open (8s) ── */}
      <Timegroup duration="8000ms" style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#000814', overflow: 'hidden' }}>
        <EFImage src={img(0)} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.22) saturate(0.6) hue-rotate(200deg)' }} />
        {/* tech grid */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(rgba(0,100,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,100,255,0.04) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />
        {/* center glow */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `radial-gradient(ellipse 70% 60% at 50% 50%,${accentColor}22 0%,transparent 70%)` }} />
        {/* bottom fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%', background: 'linear-gradient(transparent,#000814)' }} />

        <div style={{ position: 'absolute', top: 0, left: 140, right: 140, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 48, animation: anim('efSlideLeft', '0.9s', '0.3s') }}>
            <div style={{ width: 48, height: 2, backgroundColor: accentColor }} />
            <Text style={{ fontSize: '18px', color: accentColor, letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'monospace' }}>{title}</Text>
          </div>
          <Text style={{ fontSize: '108px', fontWeight: 800, color: 'white', lineHeight: 0.94, letterSpacing: '-0.04em', maxWidth: '1400px', animation: anim('efFadeUp', '1.2s', '0.8s') }}>
            {subtitle}
          </Text>
        </div>
      </Timegroup>

      {/* ── Scene 2: Solution (10s) ── */}
      <Timegroup duration="10000ms" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(135deg,${accentColor} 0%,#001a44 55%,#000814 100%)` }} />
        <EFImage src={img(1)} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.07, filter: 'grayscale(100%)' }} />

        <div style={{ position: 'absolute', top: 0, left: 140, right: 140, bottom: 120, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <Text style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.25em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: 32, animation: anim('efFadeIn', '0.8s', '0.2s') }}>
            The Solution
          </Text>
          <Text style={{ fontSize: '78px', fontWeight: 700, color: 'white', lineHeight: 1.07, letterSpacing: '-0.025em', maxWidth: '1400px', marginBottom: 52, animation: anim('efFadeUp', '1s', '0.6s') }}>
            {body}
          </Text>
          <div style={{ height: 2, width: 180, backgroundColor: 'rgba(255,255,255,0.35)', transformOrigin: 'left center', animation: anim('efBarFill', '1.2s', '1.5s') }} />
        </div>
      </Timegroup>

      {/* ── Scene 3: Stats (12s) ── */}
      <Timegroup duration="12000ms" style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#00060f', overflow: 'hidden' }}>
        <EFImage src={img(2)} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.08) saturate(0.3) hue-rotate(200deg)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: `linear-gradient(${accentColor}08 1px,transparent 1px),linear-gradient(90deg,${accentColor}08 1px,transparent 1px)`, backgroundSize: '120px 120px' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${accentColor},transparent)` }} />

        <div style={{ position: 'absolute', top: 100, left: 140, display: 'flex', alignItems: 'center', gap: 16, animation: anim('efFadeIn', '0.7s', '0.2s') }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: accentColor, animation: 'efPulse 2s ease-in-out infinite' }} />
          <Text style={{ fontSize: '18px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.25em', textTransform: 'uppercase', fontFamily: 'monospace' }}>Impact Metrics</Text>
        </div>

        <div style={{ position: 'absolute', top: 0, left: 100, right: 100, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          {[
            { stat: '40%',  label: 'Less Water Waste', sub: 'AI-driven routing',     delay: '0.4s', bar: 40 },
            { stat: '2B+',  label: 'People Served',    sub: 'Across 180+ countries', delay: '0.9s', bar: 75 },
            { stat: '99.9%',label: 'System Uptime',    sub: 'Predictive redundancy', delay: '1.4s', bar: 99 },
          ].map(({ stat, label, sub, delay, bar }) => (
            <div key={stat} style={{ flex: 1, padding: '64px 52px', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 28, animation: anim('efFadeUp', '1s', delay) }}>
              <Text style={{ fontSize: '96px', fontWeight: 800, color: 'white', letterSpacing: '-0.04em', lineHeight: 0.9, marginBottom: 24 }}>{stat}</Text>
              <Text style={{ fontSize: '22px', fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 10 }}>{label}</Text>
              <Text style={{ fontSize: '15px', color: 'rgba(255,255,255,0.4)', marginBottom: 36, fontFamily: 'monospace' }}>{sub}</Text>
              <div style={{ height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: 99, background: `linear-gradient(90deg,${accentColor},#00d4ff)`, width: `${bar}%`, transformOrigin: 'left center', animation: anim('efBarFill', '1.5s', delay) }} />
              </div>
            </div>
          ))}
        </div>
      </Timegroup>

      {/* ── Scene 4: Impact (9s) ── */}
      <Timegroup duration="9000ms" style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#000814', overflow: 'hidden' }}>
        <EFImage src={img(3)} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5) saturate(1.1)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(90deg,rgba(0,8,20,0.96) 38%,rgba(0,8,20,0.15) 100%)' }} />

        <div style={{ position: 'absolute', top: 0, left: 140, right: 140, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Text style={{ fontSize: '18px', color: accentColor, letterSpacing: '0.25em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: 32, animation: anim('efFadeIn', '0.8s', '0.3s') }}>
            The Vision
          </Text>
          <Text style={{ fontSize: '78px', fontWeight: 700, color: 'white', lineHeight: 1.07, letterSpacing: '-0.025em', maxWidth: '960px', animation: anim('efFadeUp', '1s', '0.7s') }}>
            {tagline}
          </Text>
          <Text style={{ fontSize: '28px', color: 'rgba(255,255,255,0.6)', marginTop: 40, maxWidth: '700px', lineHeight: 1.5, animation: anim('efFadeUp', '1s', '1.2s') }}>
            {body}
          </Text>
        </div>
      </Timegroup>

      {/* ── Scene 5: Outro (6s) ── */}
      <Timegroup duration="6000ms" style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#000814', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `radial-gradient(ellipse 55% 55% at 50% 50%,${accentColor}1a 0%,transparent 70%)`, animation: anim('efFadeIn', '2s', '0.5s') }} />

        <Text style={{ fontSize: '120px', fontWeight: 900, color: 'white', letterSpacing: '-0.05em', textAlign: 'center', animation: anim('efScaleReveal', '1.2s', '0.3s') }}>
          {title}
        </Text>
        <div style={{ height: 1, width: 400, backgroundColor: 'rgba(255,255,255,0.15)', margin: '40px 0', transformOrigin: 'center center', animation: anim('efBarFill', '1s', '1s') }} />
        <Text style={{ fontSize: '28px', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'monospace', textAlign: 'center', animation: anim('efFadeUp', '0.8s', '1.3s') }}>
          {cta}
        </Text>
      </Timegroup>

    </Timegroup>
  );
};

export default VideoComposition;
