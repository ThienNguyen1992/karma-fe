const StarRating = ({ rating }) => {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <i
          key={index}
          className={`fa fa-star ${
            index < rating ? "text-warning" : "text-secondary"
          }`}
        ></i>
      ))}
    </>
  );
};

export default StarRating;
