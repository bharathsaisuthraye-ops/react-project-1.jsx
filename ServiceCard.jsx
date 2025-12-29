function ServiceCard({ number, title, description }) {
  return (
    <div className="card">
      <span className="card-number">{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default ServiceCard;