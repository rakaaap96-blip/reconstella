import { HiHome, HiOfficeBuilding, HiCog, HiLightningBolt } from 'react-icons/hi';

const Services = () => {
  const services = [
    {
      icon: <HiHome className="w-8 h-8" />,
      title: 'Residential Construction',
      description: 'Beautiful, functional homes built with precision and care for your family.'
    },
    {
      icon: <HiOfficeBuilding className="w-8 h-8" />,
      title: 'Commercial Projects',
      description: 'Modern commercial spaces designed to enhance productivity and brand image.'
    },
    {
      icon: <HiCog className="w-8 h-8" />,
      title: 'Renovation & Remodeling',
      description: 'Transform your existing space into something new and extraordinary.'
    },
    {
      icon: <HiLightningBolt className="w-8 h-8" />,
      title: 'Sustainable Building',
      description: 'Eco-friendly construction solutions for a greener future.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Stellar Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive construction solutions tailored to bring your vision to life with celestial precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm">
              <div className="text-blue-600 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600">Project Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-gray-600">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;