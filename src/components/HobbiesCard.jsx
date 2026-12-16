function HobbiesCard() {
  const title = "My Hobbies";
  const description = "I enjoy cooking, baking, and taking pictures.";
  const emoji = "📷";

  return (
    <div className="card">
      <span style={{ fontSize: "48px" }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default HobbiesCard;