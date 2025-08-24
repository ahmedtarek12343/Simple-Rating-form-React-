import { use, useState } from "react";
import Star from "./Star";
import Modal from "./Modal";
import Button from "./Button";

const Rating = ({ heading = "Rate your experience", color = "gold" }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  const feedbackMessages = ["Terrible", "Poor", "Fair", "Good", "Excellent"];
  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true);
    }
  };

  const closeModal = () => {
    setSubmitted(false);
    setRating(0);
    setHover(0);
  };
  return (
    <div className="rating-container">
      <h2>{heading}</h2>
      <div className="stars">
        {stars.map((star) => (
          <Star
            key={star}
            star={star}
            rating={rating}
            hover={hover}
            color={color}
            ratingSet={setRating}
            hoverSet={setHover}
          />
        ))}
      </div>
      {rating > 0 && <p className="feedback">{feedbackMessages[rating - 1]}</p>}
      <Button
        className="submit-btn"
        disabled={rating <= 0}
        onClick={handleSubmit}
      >
        Submit
      </Button>
      {/* <button
        type="submit"
        className="submit-btn"
        onClick={handleSubmit}
        disabled={rating <= 0}
        style={{
          display: rating <= 0 ? "none" : "block",
        }}
      >
        submit
      </button> */}
      {/* Modal */}
      <Modal submitted={submitted} rating={rating} closeModal={closeModal} />
    </div>
  );
};

export default Rating;
