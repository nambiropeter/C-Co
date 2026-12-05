export default function ServicesSection({ services }) {
    return (
        <section id="services" aria-labelledby="services-title">
            <div className="container">
                <h2 className="sub-title" id="services-title">Practice areas</h2>
                <ul className="services-list">
                    {services.map((service) => (
                        <li key={service.title}>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
