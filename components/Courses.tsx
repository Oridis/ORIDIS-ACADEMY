
import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IconRenderer } from './IconRenderer';
import { Course } from '../types';
import { Filter, ChevronDown, ListFilter, Share2, Check, Search, X } from 'lucide-react';

interface CoursesProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

type SortOption = 'title' | 'duration';
type CategoryFilter = 'All' | Course['category'];

const CourseSkeleton = () => (
  <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 flex flex-col h-full animate-pulse">
    <div className="mb-6 w-16 h-16 bg-slate-200 rounded-2xl"></div>
    <div className="flex items-center justify-between mb-2">
      <div className="h-3 w-20 bg-slate-200 rounded-full"></div>
      <div className="h-3 w-12 bg-slate-200 rounded-full"></div>
    </div>
    <div className="h-8 w-3/4 bg-slate-200 rounded-lg mb-4"></div>
    <div className="space-y-2 mb-8 flex-grow">
      <div className="h-4 w-full bg-slate-200 rounded-md"></div>
      <div className="h-4 w-5/6 bg-slate-200 rounded-md"></div>
    </div>
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="h-4 w-16 bg-slate-200 rounded-md"></div>
        <div className="h-4 w-16 bg-slate-200 rounded-md"></div>
      </div>
      <div className="h-12 w-full bg-slate-200 rounded-xl"></div>
    </div>
  </div>
);

const Courses: React.FC<CoursesProps> = ({ courses, onSelectCourse }) => {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('title');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const categories: CategoryFilter[] = ['All', 'Tech', 'Design', 'Marketing', 'Audiovisuel', 'Sécurité', 'Autre'];

  // Simulate loading for premium feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const filteredAndSortedCourses = useMemo(() => {
    let result = [...courses];

    // Search Filtering
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(c => 
        c.title.toLowerCase().includes(term) || 
        c.description.toLowerCase().includes(term)
      );
    }

    // Category Filtering
    if (filter !== 'All') {
      result = result.filter(c => c.category === filter);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else {
        // Simple duration sort by extracting first number
        const durA = parseInt(a.duration.split(' ')[0]) || 0;
        const durB = parseInt(b.duration.split(' ')[0]) || 0;
        return durA - durB;
      }
    });

    return result;
  }, [filter, sortBy, searchTerm, courses]);

  const handleShare = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const url = `${window.location.origin}${window.location.pathname}#/course/${id}`;
    
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  return (
    <section id="formations" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 italic">Catalogue</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Nos <span className="text-blue-600">Formations</span> Phares
            </h3>
            <p className="text-xl text-slate-600 leading-relaxed">
              Choisissez la spécialité qui transformera votre carrière. Des programmes intensifs conçus par des professionnels.
            </p>
          </div>

          {!isLoading && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 lg:self-end animate-in fade-in duration-500">
              <div className="relative group min-w-[280px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                <input 
                  type="text"
                  placeholder="Rechercher une formation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-xl font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all shadow-sm"
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-widest">
                  <ListFilter size={16} />
                  Trier par:
                </div>
                <div className="relative inline-block w-full sm:w-auto">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 pr-10 font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer shadow-sm"
                  >
                    <option value="title">Alphabétique (A-Z)</option>
                    <option value="duration">Durée (Croissant)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Filter Pills */}
        {!isLoading && (
          <div className="flex items-center gap-3 overflow-x-auto pb-8 mb-4 no-scrollbar animate-in fade-in duration-500">
            <div className="flex items-center gap-2 pr-4 border-r border-slate-100 mr-2 shrink-0">
              <Filter size={18} className="text-blue-600" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Filtrer:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap border-2 ${
                  filter === cat 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200 hover:text-blue-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Render 6 Skeletons
            Array.from({ length: 6 }).map((_, i) => <CourseSkeleton key={i} />)
          ) : (
            filteredAndSortedCourses.map((course, idx) => (
              <div 
                key={course.id}
                className="group relative bg-slate-50 rounded-[2rem] p-8 transition-all duration-500 ease-out hover:bg-white hover:shadow-[0_20px_50px_rgba(66,125,85,0.12)] border border-transparent hover:border-blue-100 overflow-hidden flex flex-col hover:-translate-y-2 hover:scale-[1.01] animate-in fade-in zoom-in-95 duration-300"
                style={{ 
                  animationDelay: `${idx * 75}ms`,
                  animationFillMode: 'backwards' 
                }}
              >
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                  <IconRenderer icon={course.icon} className="w-8 h-8" />
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="block text-blue-600 text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform duration-300">
                    {course.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 px-2 py-1 rounded-md">
                    {course.duration}
                  </span>
                </div>
                
                <Link to={`/course/${course.id}`} className="block">
                  <h4 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {course.title}
                  </h4>
                </Link>
                
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow group-hover:text-slate-700 transition-colors duration-300">
                  {course.description}
                </p>

                <div className="flex flex-col gap-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <Link 
                      to={`/course/${course.id}`}
                      className="inline-flex items-center gap-2 text-slate-900 font-semibold hover:text-blue-600 transition-colors"
                    >
                      Détails
                      <span className="w-4 h-px bg-slate-300 group-hover:bg-blue-600 group-hover:w-8 transition-all duration-300"></span>
                    </Link>
                    
                    <button 
                      onClick={(e) => handleShare(course.id, e)}
                      className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        copiedId === course.id ? 'text-green-600' : 'text-slate-400 hover:text-blue-600'
                      }`}
                      aria-label="Partager cette formation"
                    >
                      {copiedId === course.id ? (
                        <>
                          <Check size={14} />
                          Lien copié !
                        </>
                      ) : (
                        <>
                          <Share2 size={14} />
                          Partager
                        </>
                      )}
                    </button>
                  </div>

                  <button 
                    onClick={() => onSelectCourse(course)}
                    className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    S'inscrire
                  </button>
                </div>

                {/* Decorative Animated Background Elements */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-600/5 rounded-full scale-0 group-hover:scale-150 transition-transform duration-700 ease-in-out"></div>
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-600/0 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-[5rem]"></div>
              </div>
            ))
          )}
        </div>

        {!isLoading && filteredAndSortedCourses.length === 0 && (
          <div className="py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <p className="text-xl text-slate-500 font-medium">Aucune formation ne correspond à votre recherche.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilter('All');
              }}
              className="mt-4 text-blue-600 font-bold hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;
