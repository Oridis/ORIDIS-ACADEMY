
import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { IconRenderer } from '../components/IconRenderer';
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  BookOpen, 
  GraduationCap, 
  Play, 
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ArrowRight, 
  ListChecks,
  Trophy,
  Check,
  Tv,
  X
} from 'lucide-react';
import { Course } from '../types';

interface CourseDetailsPageProps {
  onRegister: (course: Course) => void;
}

interface Module {
  id: string;
  title: string;
  duration: string;
}

const CourseDetailsPage: React.FC<CourseDetailsPageProps> = ({ onRegister }) => {
  const { id } = useParams<{ id: string }>();
  const course = COURSES.find(c => c.id === id);
  
  // Video Player States
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Toggle Theater Mode
  const toggleTheaterMode = () => {
    setIsTheaterMode(!isTheaterMode);
  };

  // Lock scroll when theater mode is active
  useEffect(() => {
    if (isTheaterMode) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isTheaterMode]);

  // Fake curriculum generation based on course
  const modules: Module[] = useMemo(() => {
    if (!course) return [];
    return [
      { id: 'm1', title: `Introduction à ${course.title}`, duration: '45 min' },
      { id: 'm2', title: "Les fondamentaux et concepts clés", duration: '1h 30min' },
      { id: 'm3', title: "Mise en pratique : Premier projet guidé", duration: '2h 15min' },
      { id: 'm4', title: "Techniques avancées et optimisation", duration: '3h 00min' },
      { id: 'm5', title: "Examen final et certification", duration: '1h 00min' },
    ];
  }, [course]);

  // State for course progress tracker
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());

  // Load progress from localStorage
  useEffect(() => {
    if (course) {
      const saved = localStorage.getItem(`progress_${course.id}`);
      if (saved) {
        setCompletedModules(new Set(JSON.parse(saved)));
      }
    }
  }, [course]);

  // Save progress to localStorage
  useEffect(() => {
    if (course) {
      localStorage.setItem(`progress_${course.id}`, JSON.stringify(Array.from(completedModules)));
    }
  }, [completedModules, course]);

  // Simulate video progress when playing
  useEffect(() => {
    let interval: any;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case 'k':
        case ' ':
          e.preventDefault();
          setIsPlaying(prev => !prev);
          break;
        case 'm':
          e.preventDefault();
          setIsMuted(prev => !prev);
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 't':
          e.preventDefault();
          toggleTheaterMode();
          break;
        case 'escape':
          if (isTheaterMode) {
            setIsTheaterMode(false);
          }
          break;
        case 'arrowright':
          e.preventDefault();
          setProgress(prev => Math.min(prev + 5, 100));
          break;
        case 'arrowleft':
          e.preventDefault();
          setProgress(prev => Math.max(prev - 5, 0));
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTheaterMode]);

  const toggleFullscreen = () => {
    if (!videoContainerRef.current) return;

    if (!document.fullscreenElement) {
      videoContainerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const clickedPercentage = (x / rect.width) * 100;
    setProgress(Math.max(0, Math.min(100, clickedPercentage)));
  };

  const formatTime = (percent: number) => {
    const totalSeconds = 165; // 2:45
    const currentSeconds = Math.floor((percent / 100) * totalSeconds);
    const mins = Math.floor(currentSeconds / 60);
    const secs = currentSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const toggleModule = (moduleId: string) => {
    const newCompleted = new Set(completedModules);
    if (newCompleted.has(moduleId)) {
      newCompleted.delete(moduleId);
    } else {
      newCompleted.add(moduleId);
    }
    setCompletedModules(newCompleted);
  };

  const progressPercentage = Math.round((completedModules.size / modules.length) * 100);

  const relatedCourses = useMemo(() => {
    if (!course) return [];
    return COURSES.filter(c => c.category === course.category && c.id !== course.id).slice(0, 3);
  }, [course]);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Formation non trouvée</h1>
        <Link to="/" className="text-blue-600 font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Retour à l'accueil
        </Link>
      </div>
    );
  }

  // Common Video Component to avoid duplication
  const VideoPlayer = ({ theater = false }: { theater?: boolean }) => (
    <div 
      ref={theater ? null : videoContainerRef}
      className={`relative group overflow-hidden shadow-2xl bg-slate-900 cursor-pointer outline-none focus:ring-4 focus:ring-blue-600/50 transition-all duration-500
        ${theater 
          ? 'w-full max-w-6xl aspect-video rounded-3xl' 
          : 'aspect-video rounded-[2.5rem] border border-slate-200'
        }`}
      tabIndex={0}
      role="region"
      aria-label="Lecteur vidéo de présentation"
    >
      {/* Dummy Video Background */}
      <img 
        src={`https://picsum.photos/seed/${course.id}-video/1280/720`} 
        alt="" 
        aria-hidden="true"
        className={`w-full h-full object-cover transition-all duration-1000 ${isPlaying ? 'scale-105 opacity-100' : 'scale-100 opacity-60 grayscale-[40%]'}`}
        loading="lazy"
        onClick={() => setIsPlaying(!isPlaying)}
      />
      
      {/* Central Play/Pause Overlay */}
      {!isPlaying && (
        <div 
          className="absolute inset-0 flex items-center justify-center transition-all duration-500"
          onClick={() => setIsPlaying(true)}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-40 animate-pulse"></div>
            <div className="relative w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95">
              <Play size={40} fill="currentColor" className="ml-1" />
            </div>
          </div>
        </div>
      )}

      {/* Video Controls Bar */}
      <div 
        className={`absolute bottom-0 left-0 right-0 p-6 pt-16 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent transition-all duration-500 ${isPlaying ? 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0' : 'opacity-100 translate-y-0'}`}
        onClick={(e) => e.stopPropagation()} 
      >
        {/* Progress Bar Container */}
        <div 
          ref={progressBarRef}
          className="relative w-full h-2 mb-6 group/progress cursor-pointer outline-none"
          role="slider"
          aria-label="Position de lecture"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onClick={handleSeek}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full"></div>
          <div 
            className="absolute top-0 left-0 h-full bg-blue-500 rounded-full transition-all duration-150 shadow-[0_0_8px_rgba(66,125,85,0.6)]"
            style={{ width: `${progress}%` }}
          >
            {/* Playhead thumb */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 scale-0 group-hover/progress:scale-100 transition-all"></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-6">
            {/* Play/Pause Button */}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="hover:text-blue-400 transition-colors outline-none focus:ring-2 focus:ring-blue-400 rounded-lg p-1"
              aria-label={isPlaying ? "Mettre en pause (k)" : "Lire la vidéo (k)"}
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
            </button>

            {/* Volume Controls */}
            <div className="flex items-center gap-3 group/volume">
              <button 
                onClick={() => setIsMuted(!isMuted)} 
                className="hover:text-blue-400 transition-colors outline-none focus:ring-2 focus:ring-blue-400 rounded-lg p-1"
                aria-label={isMuted ? "Réactiver le son (m)" : "Couper le son (m)"}
              >
                {isMuted || volume === 0 ? <VolumeX size={22} /> : <Volume2 size={22} />}
              </button>
              <div className="w-0 group-hover/volume:w-20 overflow-hidden transition-all duration-300 flex items-center">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setVolume(val);
                    if (val > 0) setIsMuted(false);
                  }}
                  className="w-16 h-1 bg-white/30 rounded-full appearance-none accent-white cursor-pointer"
                  aria-label="Ajuster le volume"
                />
              </div>
            </div>

            {/* Time display */}
            <div className="text-xs font-bold tracking-wider font-mono" aria-label={`Temps écoulé : ${formatTime(progress)} sur 02:45`}>
              <span className="text-white">{formatTime(progress)}</span>
              <span className="mx-1 text-white/40">/</span>
              <span className="text-white/60">02:45</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Theater Mode Button */}
            <button 
              onClick={toggleTheaterMode}
              className={`transition-colors outline-none focus:ring-2 focus:ring-blue-400 rounded-lg p-1 ${isTheaterMode ? 'text-blue-400' : 'hover:text-blue-400'}`}
              aria-label="Mode Cinéma (t)"
              aria-pressed={isTheaterMode}
            >
              <Tv size={20} />
            </button>

            <div className="flex items-center gap-2 mr-4" aria-hidden="true">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
              <span className="font-black text-[10px] uppercase tracking-[0.2em] opacity-80">HD LIVE</span>
            </div>
            <button 
              onClick={toggleFullscreen}
              className="hover:text-blue-400 transition-colors outline-none focus:ring-2 focus:ring-blue-400 rounded-lg p-1"
              aria-label="Activer le plein écran (f)"
            >
              <Maximize size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      {/* Theater Mode Overlay */}
      {isTheaterMode && (
        <div 
          className="fixed inset-0 z-[60] bg-slate-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
          aria-label="Lecteur vidéo en mode cinéma"
        >
          {/* Close Theater Mode Button */}
          <button 
            onClick={() => setIsTheaterMode(false)}
            className="absolute top-6 right-6 p-4 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all z-[70] flex items-center gap-2 group"
          >
            <span className="text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Quitter le mode cinéma</span>
            <X size={28} />
          </button>

          {/* Current Video Title in Theater Mode */}
          <div className="mb-8 text-center">
             <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{course.title}</h2>
             <p className="text-slate-400 text-sm">Mode Immersif • {course.duration}</p>
          </div>

          <VideoPlayer theater />
        </div>
      )}

      <div className="container mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-slate-500 mb-8 overflow-x-auto whitespace-nowrap py-2" aria-label="Fil d'Ariane">
          <Link to="/" className="hover:text-blue-600">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium" aria-current="page">{course.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Hero Header */}
            <header className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-bl-full -mr-10 -mt-10"></div>
              
              <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center shadow-lg shrink-0">
                  <IconRenderer icon={course.icon} className="w-10 h-10" />
                </div>
                <div>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                      {course.category}
                    </span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold flex items-center gap-1">
                      <Clock size={14} /> {course.duration}
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                    {course.title}
                  </h1>
                </div>
              </div>
            </header>

            {/* Curriculum Section (Progress Tracker) */}
            <section className="space-y-8" aria-labelledby="curriculum-title">
              <div className="flex items-center justify-between">
                <h2 id="curriculum-title" className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                  <ListChecks className="text-blue-600" />
                  Programme de la formation
                </h2>
                <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full" aria-live="polite">
                  {completedModules.size} / {modules.length} modules
                </span>
              </div>

              <div className="space-y-4" role="list">
                {modules.map((module, index) => {
                  const isCompleted = completedModules.has(module.id);
                  return (
                    <div 
                      key={module.id}
                      role="listitem"
                      onClick={() => toggleModule(module.id)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleModule(module.id)}
                      tabIndex={0}
                      className={`flex items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-300 group outline-none focus:ring-2 focus:ring-blue-600 ${
                        isCompleted 
                        ? 'bg-blue-50 border-blue-200 shadow-sm' 
                        : 'bg-white border-slate-100 hover:border-blue-200 hover:bg-slate-50'
                      }`}
                      aria-label={`Module ${index + 1}: ${module.title}. Statut: ${isCompleted ? 'terminé' : 'non terminé'}. Cliquer pour changer.`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 transition-all ${
                        isCompleted 
                        ? 'bg-blue-600 border-blue-600 text-white' 
                        : 'border-slate-200 bg-white text-transparent group-hover:border-blue-300'
                      }`} aria-hidden="true">
                        <Check size={18} strokeWidth={3} />
                      </div>
                      <div className="flex-grow">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                          Module {index + 1}
                        </span>
                        <h4 className={`font-bold transition-colors ${isCompleted ? 'text-blue-900' : 'text-slate-700'}`}>
                          {module.title}
                        </h4>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                          <Clock size={12} /> {module.duration}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {progressPercentage === 100 && (
                <div className="bg-green-50 border border-green-100 p-6 rounded-3xl flex items-center gap-6 animate-in zoom-in-95 duration-500" role="alert">
                  <div className="w-16 h-16 bg-green-500 text-white rounded-2xl flex items-center justify-center shadow-lg shrink-0">
                    <Trophy size={32} />
                  </div>
                  <div>
                    <h4 className="text-green-800 font-bold text-lg mb-1">Félicitations !</h4>
                    <p className="text-green-700 text-sm">Vous avez terminé l'aperçu du programme. Inscrivez-vous pour débloquer le contenu complet et obtenir votre certification.</p>
                  </div>
                </div>
              )}
            </section>

            {/* Video Player Section */}
            <section className="space-y-8" aria-labelledby="video-title">
              <h2 id="video-title" className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <BookOpen className="text-blue-600" />
                Présentation de la formation
              </h2>

              <VideoPlayer />

              <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed">
                <p>{course.longDescription}</p>
              </div>
            </section>

            {/* Prerequisites */}
            <section className="bg-slate-100/50 rounded-3xl p-8 space-y-6" aria-labelledby="prerequisites-title">
              <h2 id="prerequisites-title" className="text-2xl font-bold text-slate-900">Prérequis</h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {course.prerequisites.map((pre, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200">
                    <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={20} aria-hidden="true" />
                    <span className="text-slate-700">{pre}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Instructor */}
            <section className="space-y-8" aria-labelledby="instructor-title">
              <h2 id="instructor-title" className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <GraduationCap className="text-blue-600" />
                Votre Formateur
              </h2>
              <article className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                <img 
                  src={course.instructor.image} 
                  alt={course.instructor.name} 
                  className="w-32 h-32 rounded-3xl object-cover shadow-xl border-4 border-white"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{course.instructor.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4 italic">{course.instructor.role}</p>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    {course.instructor.bio}
                  </p>
                </div>
              </article>
            </section>

            {/* Related Courses Section */}
            {relatedCourses.length > 0 && (
              <section className="space-y-8 pt-8" aria-labelledby="related-title">
                <div className="flex items-center justify-between">
                  <h2 id="related-title" className="text-2xl font-bold text-slate-900">Formations Similaires</h2>
                  <Link to="/#formations" className="text-blue-600 font-bold text-sm flex items-center gap-2 hover:underline">
                    Tout voir <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {relatedCourses.map((rel) => (
                    <Link 
                      key={rel.id} 
                      to={`/course/${rel.id}`}
                      className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all flex flex-col outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors" aria-hidden="true">
                          <IconRenderer icon={rel.icon} className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-0.5">
                            {rel.category}
                          </span>
                          <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                            {rel.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-grow">
                        {rel.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{rel.duration}</span>
                        <span className="text-blue-600 font-bold text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true">Découvrir →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              {/* Progress Sidebar Widget */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100" aria-label="État de votre progression">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-slate-900">Votre Progression</h4>
                  <span className="text-blue-600 font-black" aria-live="polite">{progressPercentage}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-4" role="progressbar" aria-valuenow={progressPercentage} aria-valuemin={0} aria-valuemax={100}>
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-700 ease-out shadow-[0_0_8px_rgba(66,125,85,0.4)]"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-400 text-center">
                  Cochez les modules du programme pour suivre votre avancée.
                </p>
              </div>

              {/* Registration CTA Widget */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-blue-900/10 border border-slate-100 space-y-8">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-slate-900">Prêt à commencer ?</h4>
                  <p className="text-slate-500">Inscrivez-vous dès maintenant pour réserver votre place. Places limitées par session.</p>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => onRegister(course)}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-3 group outline-none focus:ring-4 focus:ring-blue-600/30"
                  >
                    S'inscrire à cette session
                  </button>
                  <p className="text-center text-sm text-slate-400">Paiement en plusieurs fois disponible</p>
                </div>

                <div className="pt-8 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-4 text-slate-700">
                    <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center" aria-hidden="true">
                      <CheckCircle className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Certificat de réussite</p>
                      <p className="text-xs text-slate-500">Délivré après examen final</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-slate-700">
                    <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center" aria-hidden="true">
                      <CheckCircle className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Accès à vie</p>
                      <p className="text-xs text-slate-500">Contenu mis à jour régulièrement</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
