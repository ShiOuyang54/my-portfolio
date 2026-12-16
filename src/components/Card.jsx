function Card() {
  const title = "My React Project";
  const description = "This is my first React project.";
  const emoji = "💻";

  return (
    <div className="card">
      <span style={{ fontSize: "48px" }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;