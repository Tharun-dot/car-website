import "./Hero.css";
import arrow_btn from "../../assets/arrow_btn.png";
import pause_icon from "../../assets/pause_icon.png";
import play_icon from "../../assets/play_icon.png";

const Hero = ({
  setPlayStatus,
  heroCount,
  heroData,
  setHeroCount,
  playStatus,
}) => {
  return (
    <div className="hero">
      <div className="hero-left">
        <div className="hero-text">
          <p>{heroData.List1}</p>
          <p>{heroData.List2}</p>
        </div>

        <div className="hero-explore">
          <p>Explore the features</p>
          <img src={arrow_btn} alt="arrow button" />
        </div>

        <div className="hero-dot-play">
          <ul className="hero-dots">
            {[0, 1, 2].map((i) => (
              <li
                key={i}
                onClick={() => setHeroCount(i)}
                className={heroCount === i ? "hero-dot orange" : "hero-dot"}
              />
            ))}
          </ul>

          <div className="hero-play">
            <img
              onClick={() => setPlayStatus(!playStatus)}
              src={playStatus ? pause_icon : play_icon}
              alt={playStatus ? "Pause" : "Play"}
            />
            <p>See the video</p>
          </div>
        </div>
      </div>

      <div className="hero-right">
        {/* Replace with background image or video component */}
        <div className="hero-car-image"></div>
      </div>
    </div>
  );
};

export default Hero;
