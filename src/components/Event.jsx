import React from "react";

const events = [
  {
    icon : "❤️",
    title: "Engagement",
    date: "10 March 2026",
    place: "Hyderabad"
  },
  {
    title: "Haldi Ceremony",
    date: "18 June 2026",
    place: "Bride's Home"
  },
  {
    title: "Mehendi Night",
    date: "19 June 2026",
    place: "Vijayawada"
  },
  {
    title: "Wedding Ceremony",
    date: "20 June 2026",
    place: "Sri Lakshmi Convention Hall"
  }
];

const Events = () => {
  return (
    <div className="eventsSection">

      <h2 className="eventTitle">Wedding Celebrations</h2>

      <div className="timeline">

        {events.map((event, index) => (
          <div
            className={`timelineItem ${
              index % 2 === 0 ? "left" : "right"
            }`}
            key={index}
          >
            <div className="heartIcon">❤️</div>

            <div className="eventCard">
              <h3>{event.title}</h3>
              <p>{event.date}</p>
              <span>{event.place}</span>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Events;