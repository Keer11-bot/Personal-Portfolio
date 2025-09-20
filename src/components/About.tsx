import AnimatedSection from './AnimatedSection';

const About = () => {
  const highlights = [
    {
      title: "Full-Stack Development",
      description: "Proficient in both frontend and backend technologies with modern frameworks"
    },
    {
      title: "Problem Solving",
      description: "Strong analytical skills with a passion for solving complex technical challenges"
    },
    {
      title: "Team Collaboration",
      description: "Excellent communication skills and experience working in agile environments"
    },
    {
      title: "Continuous Learning",
      description: "Always staying updated with the latest technologies and best practices"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedSection animation="fade-in-section">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About <span className="text-teal-600">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-8 rounded-full"></div>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image and Info */}
          <AnimatedSection animation="slide-in-left">
            <div className="text-center lg:text-left">
              <div className="w-64 h-64 mx-auto lg:mx-0 mb-8 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 p-1 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  <img src="/images/me-removebg-preview (1).png" alt="Keerthan" className="object-cover w-full h-full" />
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-800 mb-4">Chemical Engineering Student & Aspiring Developer</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6 font-medium">
                I am a dedicated 4th-year Chemical Engineering student at IIT Hyderabad with a passion for technology and software development.
                Currently in my 7th semester, I combine my analytical engineering mindset with programming skills to create efficient,
                scalable, and user-friendly applications.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                My journey bridges the gap between chemical engineering principles and modern software development.
                I believe in writing clean, maintainable code and am always eager to learn and adapt to new technologies
                while applying my problem-solving skills from engineering.
              </p>
            </div>
          </AnimatedSection>

          {/* Highlights */}
          <AnimatedSection animation="slide-in-right">
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`card-hover bg-gray-50 p-6 rounded-2xl hover:shadow-lg hover:bg-white group animate-delay-${(index + 1) * 100}`}
                >
                  <h4 className="font-display text-xl font-semibold text-gray-800 mb-3">{highlight.title}</h4>
                  <p className="text-gray-600 leading-relaxed font-medium">{highlight.description}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;