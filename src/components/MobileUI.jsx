import React from 'react';

export default function MobileUI() {
  return (
    <>
      {/* ==================== පිටුව 1 (Grape) ==================== */}
      <div className="text-section" style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'flex-start', 
        justifyContent: 'flex-start', // 📌 space-between වෙනුවට flex-start දාලා ඔක්කොම උඩට ගත්තා
        padding: '6vh 6vw 4vh 6vw', 
        boxSizing: 'border-box',
        position: 'relative' 
      }}>
        {/* 📌 රවුම් කරපු නම මැදට ගත්තා */}
        <h1 style={{ 
          fontSize: '1.8rem', 
          margin: '0 auto 4vh auto', // 📌 margin auto දාලා මැදට ගත්තා
          width: '100%', 
          textAlign: 'center',       // 📌 Center කළා
          color: 'transparent', 
          WebkitTextStroke: '1.5px #fafafa', 
          fontFamily: 'sans-serif', 
          textShadow: '3px 5px 10px rgba(0, 0, 0, 0.4)' 
        }}>
          Cuvée Elizabeth
        </h1>

        {/* 📌 "2" කෑල්ල (Quality Ingredients) දැන් ලස්සනට උඩින්ම පිහිටනවා */}
        <div style={{ width: '55vw', textAlign: 'left', zIndex: 5 }}>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff', margin: 0, lineHeight: '1.2', textShadow: '3px 4px 8px rgba(0, 0, 0, 0.3)' }}>
            Quality Ingredients
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#ffffff', marginTop: '10px', lineHeight: '1.4', textShadow: '1px 2px 4px rgba(0, 0, 0, 0.3)' }}>
            Hand-picked from the sun-drenched vineyards in the heart of France, each grape is selected with utmost care. Fermented using centuries-old traditional techniques.
          </p>
        </div>

        {/* 📌 රතු ඊතලයෙන් පෙන්නපු specs ටික උඩට (Middle/Center) ගත්තා absolute දාලා */}
        <div style={{ 
          position: 'absolute',
          right: '6vw',
          top: '55%',               // 📌 75% තිබ්බ එක 55% කරලා ගානට මැද හරියට උඩට ගත්තා
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end', 
          color: '#f0e8e8', 
          fontSize: '0.75rem',
          lineHeight: '1.6',
          zIndex: 5
        }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: '2px 0' }}><strong>Origin:</strong> France</p>
            <p style={{ margin: '2px 0' }}><strong>Vintage:</strong> 2026</p>
            <p style={{ margin: '2px 0' }}><strong>Category:</strong> Brut Rosé</p>
            <p style={{ margin: '2px 0' }}><strong>Temp:</strong> 8°C - 10°C</p>
          </div>
        </div>
      </div>

      {/* ==================== පිටුව 2 (Strawberry) ==================== */}
      <div className="text-section" style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'flex-start', 
        justifyContent: 'flex-start',
        padding: '6vh 6vw 4vh 6vw', 
        boxSizing: 'border-box',
        position: 'relative', 
        overflow: 'hidden' 
      }}>
        <div style={{ position: 'absolute', left: '4vw', top: '50%', transform: 'translate(-50%, -50%) rotate(-90deg)', fontSize: '3rem', fontWeight: 'bold', color: '#222222', opacity: 0.03, whiteSpace: 'nowrap', pointerEvents: 'none', fontFamily: 'sans-serif', letterSpacing: '6px' }}>
          100% NATURAL
        </div>

        {/* 📌 Strawberry Twist නම මැදට ගත්තා */}
        <h1 style={{ 
          fontSize: '1.8rem', 
          margin: '0 auto 4vh auto', 
          width: '100%', 
          textAlign: 'center',       // 📌 Center කළා
          color: 'transparent', 
          WebkitTextStroke: '1.5px #222222', 
          fontFamily: 'sans-serif', 
          textShadow: '3px 5px 10px rgba(0, 0, 0, 0.2)' 
        }}>
          Strawberry Twist
        </h1>

        {/* 📌 Fresh Infusion කෑල්ල උඩට ගත්තා */}
        <div style={{ width: '55vw', textAlign: 'left', zIndex: 5 }}>
          <h2 style={{ fontSize: '1.8rem', color: '#222222', margin: 0, lineHeight: '1.2', textShadow: '3px 4px 8px rgba(0, 0, 0, 0.1)' }}>
            Fresh Infusion
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#222222', marginTop: '10px', lineHeight: '1.4' }}>
            A luxurious fusion of sun-ripened wild strawberries and premium botanicals. This vibrant pink blend bursts with natural sweetness and a delicate fruity aroma.
          </p>
        </div>
      </div>

      {/* ==================== පිටුව 3 (Ginger) ==================== */}
      <div className="text-section" style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'flex-start', 
        justifyContent: 'flex-start',
        padding: '6vh 6vw 4vh 6vw', 
        boxSizing: 'border-box',
        position: 'relative' 
      }}>
        {/* 📌 Spicy Ginger නම මැදට ගත්තා */}
        <h1 style={{ 
          fontSize: '1.8rem', 
          margin: '0 auto 4vh auto', 
          width: '100%', 
          textAlign: 'center',       // 📌 Center කළා
          color: 'transparent', 
          WebkitTextStroke: '1.5px #222222', 
          fontFamily: 'sans-serif', 
          textShadow: '3px 5px 10px rgba(0, 0, 0, 0.2)' 
        }}>
          Spicy Ginger
        </h1>

        {/* 📌 Zesty Finish කෑල්ල උඩට ගත්තා */}
        <div style={{ width: '55vw', textAlign: 'left', zIndex: 5 }}>
          <h2 style={{ fontSize: '1.8rem', color: '#222222', margin: 0, lineHeight: '1.2', textShadow: '3px 4px 8px rgba(0, 0, 0, 0.1)' }}>
            Zesty Finish
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#222222', marginTop: '10px', lineHeight: '1.4' }}>
            Infused with premium ginger root for a sharp, unforgettable experience and a fiery kick that lingers beautifully.
          </p>
        </div>

        {/* 📌 මීටර් ටිකත් ගානට මැද හරියට උඩට උස්සා දකුණට කළා */}
        <div style={{ 
          position: 'absolute',
          right: '6vw',
          top: '55%',               // 📌 55% කරලා උඩට ගත්තා බෝතලේ මැදට සෙට් වෙන්න
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px', 
          width: 'auto',
          alignItems: 'flex-end',
          zIndex: 5
        }}>
          {[
            { label: 'SPICY', level: 5 },
            { label: 'SWEET', level: 2 },
            { label: 'ACIDIC', level: 3 }
          ].map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', width: '150px' }}>
              <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#222' }}>{item.label}</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div key={dot} style={{ 
                    width: '7px', 
                    height: '7px', 
                    borderRadius: '50%', 
                    backgroundColor: dot <= item.level ? '#222' : '#d1b99f' 
                  }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}