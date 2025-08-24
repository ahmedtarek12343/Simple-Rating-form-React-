const star = ({ star, rating, hover, color, ratingSet, hoverSet }) => {
  return (
    <span
      onClick={() => ratingSet(star)}
      onMouseEnter={() => hoverSet(star)}
      onMouseLeave={() => hoverSet(0)}
      className="star"
      style={{ color: star <= (hover || rating) ? color : "" }}
    >
      {"\u2605"}
    </span>
  );
};

export default star;
