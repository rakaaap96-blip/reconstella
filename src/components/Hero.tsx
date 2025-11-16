import { HiArrowRight } from 'react-icons/hi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/images/HeroWallpaper.webp")',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/90"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Building Your Vision,
          <span className="text-blue-400 block">Like Stars Aligning</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          Precision construction services that bring your dreams to life with stellar quality and reliability.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contact"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2"
          >
            Start Your Project
            <HiArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#projects"
            className="bg-white/20 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/30 transition-colors duration-300"
          >
            View Our Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;