import React, { useState } from "react";

const BestWishes = () => {
  const [wishes, setWishes] = useState([
    { name: "Family", message: "May your journey together be filled with love, prosperity, and endless joy 💚" },
    { name: "Best Friend", message: "A beautiful beginning to a lifetime of love and happiness ✨" },
    { name: "Relatives", message: "Wishing you both a magical and blessed married life 🌿" },
  ]);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !message) return;

    setWishes([{ name, message }, ...wishes]);
    setName("");
    setMessage("");
  };

  return (
    <section className="wishesSection">
         {/* 🌿 Floating Leaves */}
        <div className="leavesContainer">
            {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className="leaf"></span>
            ))}
        </div>

      <h2 className="wishesTitle">Blessings & Wishes</h2>
      <p className="wishesSub">Celebrating love with heartfelt messages</p>

      {/* Wishes */}
      <div className="wishesGrid">
        {wishes.map((wish, index) => (
          <div className="wishCard" key={index}>
            <h4>{wish.name}</h4>
            <p>"{wish.message}"</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="wishForm">
        <h3>Send Your Blessings</h3>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Write your wishes..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={handleSubmit}>
          Send Wishes ✨
        </button>
      </div>

    </section>
  );
};

export default BestWishes;