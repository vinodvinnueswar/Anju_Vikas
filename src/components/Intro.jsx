import React from "react";
import Couple from "../assets/images/couple.png";
import Frame from "../assets/images/frame.png";
import sidelamp from "../assets/images/sidelamp.png";
import mandala from "../assets/images/mandala.png";

const Intro = () => {
  return (
    <div className="introContainer">

      <div className="leavesContainer">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="leaf"></span>
        ))}
      </div>

      {/* Top Decoration */}
      <div className="topDecor">

        <img src={sidelamp} alt="lamp" className="lamp leftLamp"/>

        <img src={mandala} alt="mandala" className="mandala"/>

        <img src={sidelamp} alt="lamp" className="lamp rightLamp"/>

      </div>

      <p className="inviteText">
        Together with their families invite you to celebrate their wedding
      </p>

      <div className="photoFrameWrapper">

        <img src={Frame} alt="frame" className="frameImg"/>

        <img src={Couple} alt="couple" className="coupleImg"/>

      </div>

      {/* Save Date */}
      <div className="saveDateBox">

        <p className="saveText">SAVE THE DATE</p>

        <div className="dateDesign">
          <span className="day">20</span>

          <div className="monthYear">
            <span>June</span>
            <span>2026</span>
          </div>
        </div>

      </div>

      <h1 className="coupleNames">
        Anju <span>&</span> Vikas
      </h1>

    </div>
  );
};

export default Intro;