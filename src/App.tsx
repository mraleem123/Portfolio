import { useState, useEffect } from 'react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setMobileMenuOpen(false);
    }
  };

  const skills = [
    { name: 'HTML5', icon: '🌐', color: 'bg-orange-100 border-orange-400' },
    { name: 'CSS3', icon: '🎨', color: 'bg-blue-100 border-blue-400' },
    { name: 'JavaScript', icon: '⚡', color: 'bg-yellow-100 border-yellow-400' },
    { name: 'React', icon: '⚛️', color: 'bg-cyan-100 border-cyan-400' },
    { name: 'TypeScript', icon: '📘', color: 'bg-blue-100 border-blue-400' },
    { name: 'Tailwind CSS', icon: '🌊', color: 'bg-teal-100 border-teal-400' },
    { name: 'Git', icon: '🔀', color: 'bg-red-100 border-red-400' },
  ];

  const projects = [
    {
      title: 'E-Commerce Website',
      description: 'A fully functional e-commerce website with product listings, cart, and checkout. Features include user authentication, product search, shopping cart, and secure payment integration.',
      tech: ['React', 'Tailwind CSS', 'Node.js'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
      icon: '🛒',
    },
    {
      title: 'Task Management App',
      description: 'A task management application with drag-and-drop functionality. Includes features like task prioritization, due dates, team collaboration, and progress tracking.',
      tech: ['React', 'TypeScript', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=400&fit=crop',
      icon: '📋',
    },
    {
      title: 'Portfolio Website',
      description: 'A personal portfolio website to showcase projects and skills. Built with modern design principles, responsive layout, and smooth animations.',
      tech: ['React', 'Vite', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=400&fit=crop',
      icon: '💼',
    },
    {
      title: 'Weather Dashboard',
      description: 'A weather dashboard that displays real-time weather data. Features include location search, 7-day forecast, weather maps, and severe weather alerts.',
      tech: ['React', 'API Integration', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=400&fit=crop',
      icon: '🌤️',
    },
    {
      title: 'Social Media Dashboard',
      description: 'A comprehensive social media analytics dashboard. Track followers, engagement, and growth across multiple platforms in one place.',
      tech: ['Next.js', 'TypeScript', 'Prisma'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=400&fit=crop',
      icon: '📊',
    },
  ];

  // Auto-slide for projects
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [projects.length]);

  const goToProject = (index: number) => {
    setCurrentProjectIndex(index);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };

  const nextProject = () => {
    setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const experienceItems = [
   
    {
      title: 'University Projects',
      period: '2022 - 2026',
      description: 'Collaborated with teams on complex university projects including a social media dashboard and inventory management system. Worked with React, APIs, and databases.',
     
    },
    {
      title: 'Freelance Practice',
      period: '2025 - Present',
      description: 'Completed freelance projects for small businesses and startups. Built responsive websites, landing pages, and web applications using modern technologies.',
      
    },
  ];

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'team', label: 'Team' },
    { id: 'contact', label: 'Contact' },
  ];

  // Auto-slide for skills
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkillIndex((prevIndex) => (prevIndex + 1) % skills.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [skills.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Portfolio
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-200">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-2 rounded-lg text-left font-medium transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Hi, I'm a <span className="text-yellow-300">Abdul Aleem</span>
            </h1>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
              I specialize in building modern, responsive web applications using the latest technologies like React, TypeScript, and Tailwind CSS.
            </p>
           
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
            About <span className="text-indigo-600">Me</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-72 h-72 mx-auto bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                <img 
                  src="\src\IMG_20251207_120027.png" 
                  alt="Developer" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-50"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-50"></div>
            </div>
            <div>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                I am a passionate frontend developer with expertise in React, TypeScript, and Tailwind CSS. I love creating beautiful and functional web applications that provide a great user experience.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                My journey in web development started with a curiosity for how things work, and it has since grown into a full-fledged career. I enjoy learning new technologies and applying them to solve real-world problems.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">Problem Solver</span>
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">Team Player</span>
                <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">Fast Learner</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section with Auto Slider */}
      <section id="skills" className="py-20 bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
            My <span className="text-indigo-600">Skills</span>
          </h2>
          
          {/* Auto Slider */}
          <div className="relative overflow-hidden mb-8">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSkillIndex * (100 / 4)}%)` }}
            >
              {[...skills, ...skills].map((skill, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-1/2 md:w-1/4 px-3"
                >
                  <div className={`${skill.color} border-2 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2`}>
                    <span className="text-5xl mb-4 block">{skill.icon}</span>
                    <span className="text-lg font-bold text-slate-700">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Indicators */}
          <div className="flex justify-center space-x-2">
            {skills.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSkillIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSkillIndex === index ? 'bg-indigo-600 w-8' : 'bg-slate-400 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
            Experience / <span className="text-indigo-600">Education</span>
          </h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2"></div>
            
            <div className="space-y-12">
              {experienceItems.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-indigo-600 rounded-full transform -translate-x-1/2 border-4 border-white shadow-lg z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-gradient-to-br from-white to-slate-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                        <span className="text-sm text-indigo-600 font-medium">{item.period}</span>
                      </div>
                      <p className="text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section with Carousel */}
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            My <span className="text-indigo-400">Projects</span>
          </h2>
          
          {/* Carousel Container */}
          <div className="relative">
            {/* Carousel Inner */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentProjectIndex * 100}%)` }}
              >
                {projects.map((project, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative h-[500px] md:h-[550px]">
                      {/* Background Image with Overlay */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${project.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                      </div>
                      
                      {/* Project Content */}
                      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                        <div className="max-w-3xl">
                          <span className="text-6xl mb-4 block">{project.icon}</span>
                          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.title}</h3>
                          <p className="text-lg text-gray-300 mb-6">{project.description}</p>
                          <div className="flex flex-wrap gap-3 mb-6">
                            {project.tech.map((tech, techIndex) => (
                              <span key={techIndex} className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium border border-white/30">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-4">
                            <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-indigo-500/50">
                              View Project
                            </button>
                            <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all duration-300 border border-white/30 backdrop-blur-sm">
                              Source Code
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls - Previous */}
            <button 
              onClick={prevProject}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 border border-white/30 z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Carousel Controls - Next */}
            <button 
              onClick={nextProject}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 border border-white/30 z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Carousel Indicators */}
            <div className="flex justify-center mt-6 space-x-3">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToProject(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentProjectIndex === index 
                      ? 'w-10 h-3 bg-indigo-500' 
                      : 'w-3 h-3 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section id="team" className="py-20 bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
            My <span className="text-indigo-600">Team</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Member Card 1 */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden h-full flex flex-col cursor-pointer group">
              <div className="w-full h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img src="src\saeed.jpeg" alt="Team Member" className="h-full object-contain group-hover:scale-110 transition-transform duration-300">
                </img>
              </div>
              <div className="p-6 flex-grow bg-white group-hover:bg-gradient-to-r group-hover:from-indigo-50 group-hover:to-purple-50 transition-colors duration-300">
                <h5 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">Saeed Anwar</h5>
                <p className="text-slate-600 group-hover:text-slate-700">Saeed Anwar is a skilled Front-End Developer who specializes in creating responsive and user-friendly interfaces. He has strong expertise in HTML, CSS, JavaScript, and modern UI frameworks.</p>
              </div>
            </div>

            {/* Team Member Card 2 */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden h-full flex flex-col cursor-pointer group">
              <img src="src\rehman.jpeg" alt="Team Member" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300">
              </img>
              <div className="p-6 flex-grow bg-white group-hover:bg-gradient-to-r group-hover:from-indigo-50 group-hover:to-purple-50 transition-colors duration-300">
                <h5 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">M Rehman</h5>
                <p className="text-slate-600 group-hover:text-slate-700">Rehman is a talented Full Stack Developer with strong expertise in both front-end and back-end development. He builds scalable, secure, and high-performance web applications. His problem-solving skills and technical knowledge add great value to our team.</p>
              </div>
            </div>

            {/* Team Member Card 3 */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden h-full flex flex-col cursor-pointer group">
              <img src="src\ahad.jpeg" alt="Team Member" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300">
              </img>
              <div className="p-6 flex-grow bg-white group-hover:bg-gradient-to-r group-hover:from-indigo-50 group-hover:to-purple-50 transition-colors duration-300">
                <h5 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">Abdul Ahad</h5>
                <p className="text-slate-600 group-hover:text-slate-700">Ahad is a dedicated Backend Developer with strong server-side development skills. He also has basic knowledge of front-end technologies. His logical thinking helps in building reliable and efficient systems.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
            Contact <span className="text-indigo-600">Me</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Get in Touch</h3>
              <p className="text-slate-600 mb-8">Feel free to reach out to me through any of the following platforms:</p>
              
              <div className="space-y-6">
                {/* Email */}
                <a href="mailto:officialmraleem@example.com" className="flex items-center p-4  bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                  <div className="
                   flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform">
                    
                  </div>
                  <div className="ml-4">
                    <span className="block text-sm text-slate-500 font-medium">Email</span>
                    <span className="text-lg text-slate-800 font-semibold">officialmraleem@example.com</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a href="https://wa.me/03470393013" target="_blank" rel="noopener noreferrer" className="flex items-center p-4  bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                  <div className=" flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform">
                    
                  </div>
                  <div className="ml-4">
                    <span className="block text-sm text-slate-500 font-medium">WhatsApp</span>
                    <span className="text-lg text-slate-800 font-semibold">0347 0393013</span>
                  </div>
                </a>

                {/* GitHub */}
                <a href="https://github.com/mraleem123" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                  <div className="flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform">
                    
                  </div>
                  <div className="ml-4">
                    <span className="block text-sm text-slate-500 font-medium">GitHub</span>
                    <span className="text-lg text-slate-800 font-semibold">github.com/mraleem123</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a href="https://linkedin.com/in/aleem123" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                  <div className=" flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform">
                    
                  </div>
                  <div className="ml-4">
                    <span className="block text-sm text-slate-500 font-medium">LinkedIn</span>
                    <span className="text-lg text-slate-800 font-semibold">linkedin.com/in/aleem123</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-indigo-100 font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-indigo-100 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-indigo-100 font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-indigo-600 py-3 px-6 rounded-xl font-bold hover:bg-yellow-300 hover:text-indigo-700 transition-all duration-300 shadow-lg"
                >
                  Send Message 🚀
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Portfolio
              </span>
              <p className="text-slate-400 mt-2">Building the web, one project at a time.</p>
            </div>
            <div className="flex space-x-6">
              <a href="https://github.com/mraleem123" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                GitHub
              </a>
              <a href="https://linkedin.com/in/aleem123" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                LinkedIn
              </a>
              <a href="mailto:officialmraleem@example.com" className="text-slate-400 hover:text-white transition-colors">
                Email
              </a>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center">
            <p className="text-slate-400">&copy; 2025 Frontend Developer Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
