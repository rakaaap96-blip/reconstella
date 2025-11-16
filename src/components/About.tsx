import { HiCheckCircle, HiStar } from 'react-icons/hi';

const About = () => {
  const features = [
    '20+ Years of Excellence',
    '500+ Projects Completed',
    'ISO 9001 Certified',
    '24/7 Support'
  ];

  const values = [
    {
      icon: <HiStar className="w-8 h-8 text-blue-600" />,
      title: 'Excellence',
      description: 'Uncompromising quality in every project we undertake.'
    },
    {
      icon: <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">✓</div>,
      title: 'Reliability',
      description: 'Consistent delivery on time and within budget.'
    },
    {
      icon: <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">♻</div>,
      title: 'Sustainability',
      description: 'Eco-friendly practices for a better tomorrow.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Crafting Constellations of Quality
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At Reconstella, we believe every construction project is a constellation of precise elements coming together to create something extraordinary.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-6">
              Founded on the principles of precision and reliability, Reconstella has been guiding construction projects to successful completion for over two decades.
            </p>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <HiCheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Simplified Stats Section */}
          <div className="bg-blue-50 rounded-2xl p-8 text-center">
            <div className="text-5xl font-bold text-blue-600 mb-4">1000+</div>
            <p className="text-lg text-gray-700">Successful Projects Delivered</p>
            <p className="text-gray-600 mt-2">Across residential and commercial sectors</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6">
              <div className="flex justify-center mb-4">
                {value.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;