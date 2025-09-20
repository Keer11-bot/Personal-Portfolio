import React, { useEffect, useRef, useState } from 'react';
import { Code2, Database, Globe, Cloud, GitBranch } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Skills = () => {
  const [animateSkills, setAnimateSkills] = useState(false);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateSkills(true);
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  const skillCategories = [
    {
      icon: <Code2 className="w-8 h-8 text-teal-600" />,
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 88 }
      ]
    },
    {
      icon: <Database className="w-8 h-8 text-teal-600" />,
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Python", level: 82 },
        { name: "Express.js", level: 88 },
        { name: "RESTful APIs", level: 90 },
        { name: "GraphQL", level: 70 }
      ]
    },
    {
      icon: <Globe className="w-8 h-8 text-teal-600" />,
      title: "Database & Storage",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "MySQL", level: 82 },
        { name: "Firebase", level: 78 }
      ]
    },
    {
      icon: <Cloud className="w-8 h-8 text-teal-600" />,
      title: "Cloud & DevOps",
      skills: [
        { name: "Git/GitHub", level: 90 },
        { name: "CI/CD", level: 72 },
        { name: "Vercel", level: 85 },
        { name: "Netlify", level: 88 }
      ]
    }
  ];

  const tools = [
    "VS Code", "Postman", "Git", "GitHub", "GitHub Copilot", "Prettier", "Vite", 
    "ESLint", "Cursor", "Bolt","Chrome DevTools"
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <AnimatedSection animation="fade-in-section">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            My <span className="text-teal-600">Skills</span>
          </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
            A comprehensive overview of my technical skills and proficiency levels across different technologies
          </p>
          </div>
        </AnimatedSection>

        {/* Skill Categories */}
        <div ref={skillsRef} className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <AnimatedSection key={index} animation="scale-in" delay={index * 200}>
              <div className="card-hover bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl">
              <div className="flex items-center mb-8">
                  <div className="bg-gradient-to-br from-teal-500 to-blue-500 p-3 rounded-full mr-4 animate-glow">
                  {React.cloneElement(category.icon, { className: "w-8 h-8 text-white" })}
                </div>
                  <h3 className="font-display text-2xl font-bold text-gray-800">{category.title}</h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-display font-semibold text-gray-700">{skill.name}</span>
                        <span className="text-sm text-gray-500 font-medium">{skill.level}%</span>
                    </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                          className={`skill-bar h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full ${animateSkills ? 'animate' : ''}`}
                          style={{ 
                            width: animateSkills ? `${skill.level}%` : '0%',
                            transitionDelay: `${idx * 100}ms`
                          }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Tools & Technologies */}
        <AnimatedSection animation="fade-in-section">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl font-bold text-gray-800 mb-4">
              Tools & <span className="text-teal-600">Technologies</span>
            </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full"></div>
            </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {tools.map((tool, index) => (
              <div 
                key={index}
                  className={`card-hover bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl text-center hover:from-teal-50 hover:to-blue-50 hover:shadow-md group animate-delay-${(index + 1) * 50}`}
              >
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 animate-glow">
                  <GitBranch className="w-6 h-6 text-white" />
                </div>
                  <p className="font-display font-semibold text-gray-700 text-sm group-hover:text-teal-600 transition-colors">
                  {tool}
                </p>
              </div>
            ))}
          </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Skills;