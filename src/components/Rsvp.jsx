import React, { useState } from "react";


const RSVP = () => {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = () => {
    if (!name || !guests || !status) return;
    alert("Thank you for your response 💖");
    setName("");
    setGuests("");
    setStatus("");
  };

  return (
    <section className="rsvpSection">

      <h2 className="rsvpTitle">Kindly Respond</h2>
      <p className="rsvpSub">We would be delighted to celebrate with you</p>

      <div className="rsvpCard">

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Number of Guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />

        {/* Attendance */}
        <div className="rsvpOptions">
          <button
            className={status === "yes" ? "active" : ""}
            onClick={() => setStatus("yes")}
          >
            Joyfully Accept 💚
          </button>

          <button
            className={status === "no" ? "active" : ""}
            onClick={() => setStatus("no")}
          >
            Regretfully Decline
          </button>
        </div>

        <button className="submitBtn" onClick={handleSubmit}>
          Send RSVP ✨
        </button>

      </div>

    </section>
  );
};

export default RSVP;