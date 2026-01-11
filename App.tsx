
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import RegistrationModal from './components/RegistrationModal';
import ContactWidget from './components/ContactWidget';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import CourseDetailsPage from './pages/CourseDetailsPage';
import AdminPage from './pages/AdminPage';
import { Course } from './types';
import { COURSES as INITIAL_COURSES } from './constants';
import { Shield, Target, Lightbulb, Users } from 'lucide-react';

const HomePage: React.FC<{ courses: Course[], onSelectCourse: (course: Course) => void }> = ({ courses, onSelectCourse }) => {
  return (
    <>
      <Hero />
      
      {/* About & Features Section */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Content: Features */}
            <div className="space-y-12">
              <div className="max-w-xl">
                <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 italic">À Propos de nous</h2>
                <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                  Plus qu'une Académie, un <span className="text-blue-600">Accélérateur</span> de Carrière.
                </h3>
                <p className="text-xl text-slate-600 leading-relaxed mb-8">
                  ORIDIS ACADEMY forme les leaders de demain aux métiers du numérique et de la sécurité avec une approche 100% pratique.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Shield, title: "Qualité Garantie", desc: "Formations certifiantes reconnues par les pros." },
                  { icon: Target, title: "Pratique 100%", desc: "Projets réels et mises en situation." },
                  { icon: Lightbulb, title: "Innovation", desc: "Dernières technologies et pédagogie active." },
                  { icon: Users, title: "Communauté", desc: "Réseau dynamique d'anciens élèves." }
                ].map((feature, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <feature.icon size={24} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content: Contact Form */}
            <div className="lg:sticky lg:top-32">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      <Courses courses={courses} onSelectCourse={onSelectCourse} />

      {/* Call to Action Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 max-w-3xl mx-auto">
            Prêt à lancer votre carrière internationale ?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Ne laissez pas passer votre chance. Les inscriptions pour la nouvelle session sont ouvertes.
          </p>
          <a href="#formations" className="inline-block bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all shadow-2xl">
            Je m'inscris maintenant
          </a>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />
    </>
  );
};

const App: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('oridis_custom_courses');
    const custom = saved ? JSON.parse(saved) : [];
    return [...INITIAL_COURSES, ...custom];
  });

  // Sync courses with localStorage when custom ones change
  const updateCourses = (newCourses: Course[]) => {
    setCourses(newCourses);
    // We only want to save the "new" ones that are not in INITIAL_COURSES
    const initialIds = new Set(INITIAL_COURSES.map(c => c.id));
    const customOnes = newCourses.filter(c => !initialIds.has(c.id));
    localStorage.setItem('oridis_custom_courses', JSON.stringify(customOnes));
  };

  // Dynamic SEO: Update document title and description based on context
  useEffect(() => {
    if (selectedCourse) {
      const originalTitle = document.title;
      const originalDescription = document.querySelector('meta[name="description"]')?.getAttribute('content');
      
      document.title = `Inscription : ${selectedCourse.title} | ORIDIS ACADEMY`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', `Inscrivez-vous à la formation ${selectedCourse.title} chez ORIDIS ACADEMY. ${selectedCourse.description}`);
      
      return () => {
        document.title = originalTitle;
        if (originalDescription) {
          document.querySelector('meta[name="description"]')?.setAttribute('content', originalDescription);
        }
      };
    }
  }, [selectedCourse]);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedCourse(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <HashRouter>
      <div className="relative min-h-screen">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage courses={courses} onSelectCourse={handleSelectCourse} />} />
            <Route path="/course/:id" element={<CourseDetailsPage onRegister={handleSelectCourse} />} />
            <Route path="/admin" element={<AdminPage courses={courses} onUpdateCourses={updateCourses} />} />
          </Routes>
        </main>

        <Footer />
        <ContactWidget />
        
        {selectedCourse && (
          <RegistrationModal 
            course={selectedCourse} 
            onClose={handleCloseModal} 
          />
        )}
      </div>
    </HashRouter>
  );
};

export default App;
