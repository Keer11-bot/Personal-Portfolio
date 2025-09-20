import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Education = () => {
  const education = [
    {
      degree: "BTECH in Chemical Engineering",
      institution: "Indian Institute of Technology Hyderabad",
      location: "Hyderabad, Telangana",
      duration: "2022 - 2026",
      gpa: "Currently in 7th Semester",
      achievements: [
        "Pursuing 4th Year (7th Semester)",
        "Strong foundation in Process Engineering",
        "Active in coding and development projects"
      ]
    },
    {
      degree: "Higher Secondary Education (12th Grade)",
      institution: "Narayana P.U College",
      location: "Karnataka, India",
      duration: "2020 - 2022",
      gpa: "96.33%",
      achievements: [
        "Science Stream - Physics, Chemistry, Mathematics",
        "Performed well in JEE Advanced",
        "Strong foundation in analytical thinking"
      ]
    },
    {
      degree: "Secondary School Education (10th Grade)",
      institution: "Narayana Olympiad School",
      location: "Karnataka, India",
      duration: "2019 - 2020",
      gpa: "95.4%",
      achievements: [
        "Outstanding academic performance",
        "Perfect Score in Mathematics",
        "Strong foundation in core subjects"
      ]
    }
  ];

  const certifications = [
    "Web Development Fundamentals",
    "JavaScript & React.js",
    "C++ Programming",
    "Data Structures & Algorithms"
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <AnimatedSection animation="fade-in-section">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            My <span className="text-teal-600">Education</span>
          </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
            My academic journey and professional certifications that have shaped my technical expertise
          </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {education.map((edu, index) => (
            <AnimatedSection key={index} animation="scale-in" delay={index * 200}>
              <div className="card-hover bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl">
              <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-teal-500 to-blue-500 p-3 rounded-full mr-4 animate-glow">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                    <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {edu.gpa}
                  </span>
                </div>
              </div>
              
                <h3 className="font-display text-xl font-bold text-gray-800 mb-4 leading-tight">
                {edu.degree}
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <GraduationCap className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">{edu.institution}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">{edu.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">{edu.duration}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                  <h4 className="font-display font-semibold text-gray-800 mb-3 flex items-center">
                  <Award className="w-4 h-4 mr-2 text-teal-600" />
                  Achievements
                </h4>
                <ul className="space-y-2">
                  {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start font-medium">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Certifications */}
        <AnimatedSection animation="fade-in-section">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-display text-2xl font-bold text-gray-800 mb-6 text-center">
            Professional <span className="text-teal-600">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
                <div key={index} className={`card-hover bg-gradient-to-r from-teal-50 to-blue-50 p-4 rounded-xl text-center hover:from-teal-100 hover:to-blue-100 animate-delay-${(index + 1) * 100}`}>
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center animate-glow">
                  <Award className="w-6 h-6 text-white" />
                </div>
                  <p className="font-display font-semibold text-gray-800 text-sm">{cert}</p>
              </div>
            ))}
          </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Education;