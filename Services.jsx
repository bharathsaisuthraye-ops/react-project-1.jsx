mport ServiceCard from "./ServiceCard";

function Services() {
  const servicesData = [
    {
      id: 1,
      title: "UI/UX Design",
      description:
        "Mobile applications can be built for iOS, Android, or cross-platform."
    },
    {
      id: 2,
      title: "Digital Marketing",
      description:
        "Creating a cohesive brand identity using visual elements."
    },
    {
      id: 3,
      title: "Web Development",
      description:
        "Develop and deploy scalable web applications."
    },
    {
      id: 4,
      title: "AI and Automation",
      description:
        "AI systems that perform tasks requiring human intelligence."
    }
  ];

  return (
    <section className="services">
      <h2>WHAT WE OFFER</h2>

      <div className="service-grid">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={service.id}
            number={0${index + 1}}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;