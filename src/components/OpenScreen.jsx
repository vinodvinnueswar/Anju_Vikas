import React, { useState, useRef } from "react";

const OpenScreen = ({ onEnter }) => {
  const [hide, setHide] = useState(false);
  const [burst, setBurst] = useState(false);
  const audioRef = useRef(null);

  const handleEnter = () => {
    setBurst(true);

    // 🎵 play music
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }

    // smooth exit timing
    setTimeout(() => {
      setHide(true);
    }, 500);

    setTimeout(() => {
      onEnter();
    }, 1400);
  };

  return (
    <div className={`openScreen ${hide ? "fadeOut blurOut" : ""}`}>

      {/* 🎥 LIGHT SWEEP */}
      <div className="lightSweep"></div>

      {/* 🌟 GOLD GLOW */}
      <div className="glow"></div>

      {/* 🌸 MANDALA CENTER */}
      <div className="mandalaWrapper2">
        <img src="/mandala2.png" alt="mandala2" className="mandala2" />
      </div>

      {/* 🎵 BACKGROUND MUSIC */}
      <audio ref={audioRef} src="/music.mp3" loop />

      {/* 🌿 FLOATING LEAVES */}
      <div className="leavesContainer">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="leaf"></span>
        ))}
      </div>

      {/* ✨ GOLD BURST */}
      {burst && (
        <div className="burstContainer">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="particle"></span>
          ))}
        </div>
      )}

      {/* 💎 MAIN CONTENT */}
      <div className="openContent">

        

        <p className="welcomeText">A Wedding Celebration</p>

        <h1 className="coupleNames">
          Anju <span>&</span> Vikas
        </h1>

        <p className="tagline">
          Together with their families,<br />
          request the pleasure of your presence<br />
          to celebrate their union
        </p>

        <button className="openBtn" onClick={handleEnter}>
          Open Invitation
        </button>

      </div>

    </div>
  );
};

export default OpenScreen;