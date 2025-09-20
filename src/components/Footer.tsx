import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <footer className="bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white py-12 relative">
      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-teal-500 to-teal-600 p-3 rounded-full hover:from-teal-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl"
        title="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 text-white" />
      </button>

      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
              Keerthan DM
            </h3>
            <p className="text-gray-300 leading-relaxed font-medium">
              Chemical Engineering student at IIT Hyderabad with a passion for software development. 
              Creating innovative solutions and always eager to learn new technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-xl font-semibold mb-4 text-teal-400">Quick Links</h4>
            <nav className="grid md:grid-cols-3 gap-4">
              {['Home', 'About', 'Education', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const element = document.querySelector(`#${item.toLowerCase()}`);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-gray-300 hover:text-teal-400 transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Additional Note */}
        <div className="text-center mt-6 pt-6 border-t border-gray-700">
          <p className="text-sm text-gray-500 font-medium">
            Thank you for visiting my portfolio. Looking forward to connecting with you!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;