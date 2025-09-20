import { Download } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
  <section id="home" className="min-h-screen flex items-center justify-center relative bg-[url('https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg')] bg-cover bg-center bg-no-repeat overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animate-delay-300"></div>
        <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-float animate-delay-500"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <AnimatedSection animation="fade-in-section">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm <span className="text-teal-600">Keerthan</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection animation="fade-in-section" delay={200}>
          <p className="font-bold text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto leading-relaxed">
            Chemical Engineering Student at IIT Hyderabad & Aspiring Software Developer creating innovative solutions with modern technologies
          </p>
        </AnimatedSection>

        <AnimatedSection animation="scale-in" delay={400}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToAbout}
              className="btn-smooth bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-teal-600 hover:to-teal-700 shadow-lg hover:shadow-xl animate-glow"
            >
              Explore My Work
            </button>
            <button className="btn-smooth border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-blue-900 flex items-center gap-2">
              <Download size={20} />
              Download Resume
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Hero;