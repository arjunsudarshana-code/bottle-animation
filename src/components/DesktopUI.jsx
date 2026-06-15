import React from 'react';

export default function DesktopUI() {
  return (
    <>
      {/* ==================== පිටුව 1 ==================== */}
      <div className="text-section" style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '10vw', position: 'relative' }}>
        <h1 style={{ fontSize: '5rem', margin: 0, width: '90vw', textAlign: 'center', color: 'transparent', WebkitTextStroke: '3px #fafafa', fontFamily: 'sans-serif', textShadow: '5px 8px 15px rgba(0, 0, 0, 0.4)' }}>
          Cuvée Elizabeth
        </h1>
        <div style={{ width: '400px', marginTop: '20px' }}>
          <h2 style={{ fontSize: '8rem', color: '#ffffff', margin: 0, textShadow: '4px 6px 12px rgba(0, 0, 0, 0.3)' }}>Quality Ingredients</h2>
          <p style={{ fontSize: '1.4rem', color: '#ffffff', marginTop: '15px', lineHeight: '1.4', textShadow: '1px 2px 4px rgba(0, 0, 0, 0.2)' }}>
            Hand-picked from the sun-drenched vineyards in the heart of France, each grape is selected with utmost care. Fermented using centuries-old traditional techniques, this vintage delivers an unmatched richness and a sophisticated, smooth finish that lingers beautifully on the palate.
          </p>
        </div>
        <div style={{ position: 'absolute', right: '10vw', bottom: '15vh', borderLeft: '2px solid #333', paddingLeft: '20px', lineHeight: '2', color: '#f0e8e8', fontSize: '1rem' }}>
          <p style={{ margin: 0 }}><strong>Origin:</strong> France</p>
          <p style={{ margin: 0 }}><strong>Vintage:</strong> 2026</p>
          <p style={{ margin: 0 }}><strong>Category:</strong> Brut Rosé</p>
          <p style={{ margin: 0 }}><strong>Temp:</strong> 8°C - 10°C</p>
        </div>
      </div>

      {/* ==================== පිටුව 2 ==================== */}
      <div className="text-section" style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', paddingRight: '10vw', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: '6vw', top: '50%', transform: 'translate(-50%, -50%) rotate(-90deg)', fontSize: '8rem', fontWeight: 'bold', color: '#222222', opacity: 0.05, whiteSpace: 'nowrap', pointerEvents: 'none', fontFamily: 'sans-serif', letterSpacing: '10px' }}>
          100% NATURAL
        </div>
        <h1 style={{ fontSize: '5rem', margin: 0, width: '90vw', textAlign: 'center', alignSelf: 'center', color: 'transparent', WebkitTextStroke: '3px #222222', fontFamily: 'sans-serif', textShadow: '5px 8px 15px rgba(0, 0, 0, 0.4)' }}>
          Strawberry Twist
        </h1>
        <div style={{ width: '400px', marginTop: '20px', textAlign: 'right' }}>
          <h2 style={{ fontSize: '8rem', color: '#222222', margin: 0, textShadow: '4px 6px 12px rgba(0, 0, 0, 0.3)' }}>Fresh Infusion</h2>
          <p style={{ fontSize: '1.4rem', color: '#222222', marginTop: '10px', lineHeight: '1.6', textShadow: '1px 2px 4px rgba(0, 0, 0, 0.2)' }}>
            A luxurious fusion of sun-ripened wild strawberries and premium botanicals. This vibrant pink blend bursts with natural sweetness and a delicate fruity aroma, offering a refreshing, crisp taste experience that elevates any celebration.
          </p>
        </div>
      </div>

      {/* ==================== පිටුව 3 ==================== */}
      <div className="text-section" style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '10vw', position: 'relative' }}>
        <h1 style={{ fontSize: '5rem', margin: 0, width: '90vw', textAlign: 'center', color: 'transparent', WebkitTextStroke: '3px #222222', fontFamily: 'sans-serif', textShadow: '5px 8px 15px rgba(0, 0, 0, 0.4)' }}>
          Spicy Ginger
        </h1>
        <div style={{ width: '400px', marginTop: '20px' }}>
          <h2 style={{ fontSize: '8rem', color: '#222222', margin: 0, textShadow: '4px 6px 12px rgba(0, 0, 0, 0.3)' }}>Zesty Finish</h2>
          <p style={{ fontSize: '1.4rem', color: '#222222', marginTop: '10px', lineHeight: '1.5', textShadow: '1px 2px 4px rgba(0, 0, 0, 0.2)' }}>
            Infused with premium ginger root for a sharp, unforgettable experience.
          </p>
        </div>
        <div style={{ position: 'absolute', right: '10vw', top: '40%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {[
            { label: 'SPICY', level: 5 },
            { label: 'SWEET', level: 2 },
            { label: 'ACIDIC', level: 3 }
          ].map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', width: '60px', color: '#222' }}>{item.label}</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div key={dot} style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: dot <= item.level ? '#222' : '#d1b99f' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}