import { useNavigate, useLocation } from "react-router-dom";
import "./BottomStepper.css";

const steps = ["/", "/login", "/signup", "/profile"];

const BottomStepper = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = steps.indexOf(location.pathname) + 1;

  return (
    <div className="bottom-stepper">
      {/* Home */}
      <button
        className="icon-btn"
        onClick={() => navigate("/")}
        aria-label="Home"
      >
        🏠
      </button>

      {/* Center Controls */}
      <div className="step-controls">
        <button
          className="icon-btn"
          disabled={currentIndex === 1}
          onClick={() => navigate(steps[currentIndex - 2])}
        >
          ‹
        </button>

        <span className="step-text">
          {currentIndex} of {steps.length}
        </span>

        <button
          className="icon-btn"
          disabled={currentIndex === steps.length}
          onClick={() => navigate(steps[currentIndex])}
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default BottomStepper;
