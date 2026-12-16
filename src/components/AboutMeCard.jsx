function AboutMeCard() {
  const title = "About Me";
  const description = "I am a high school student learning React.";
  const emoji = "😊";

  return (
    <div className="card">
      <span style={{ fontSize: "48px" }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default AboutMeCard;