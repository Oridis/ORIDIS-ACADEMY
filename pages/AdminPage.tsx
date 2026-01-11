
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  Plus, 
  Trash2, 
  Mail, 
  Phone, 
  Calendar, 
  LayoutDashboard,
  Search,
  Filter,
  Download,
  AlertCircle,
  X,
  Save,
  ChevronRight,
  UserCircle,
  ClipboardList
} from 'lucide-react';
import { Course, Registration, CourseCategory } from '../types';
import { IconRenderer } from '../components/IconRenderer';

interface AdminPageProps {
  courses: Course[];
  onUpdateCourses: (courses: Course[]) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ courses, onUpdateCourses }) => {
  const [activeTab, setActiveTab] = useState<'subs' | 'courses'>('subs');
  const [subs, setSubs] = useState<Registration[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Course Form State with all requested fields
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    category: 'Tech' as CourseCategory,
    icon: 'code',
    duration: '',
    longDescription: '',
    prerequisitesRaw: '', // For comma-separated input
    instructor: {
      name: '',
      role: '',
      bio: '',
      image: 'https://i.pravatar.cc/150?u=new'
    }
  });

  useEffect(() => {
    const savedSubs = localStorage.getItem('oridis_subscriptions');
    if (savedSubs) {
      setSubs(JSON.parse(savedSubs));
    }
    window.scrollTo(0, 0);
  }, []);

  const handleDeleteSub = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer cette inscription ?')) {
      const updated = subs.filter(s => s.id !== id);
      setSubs(updated);
      localStorage.setItem('oridis_subscriptions', JSON.stringify(updated));
    }
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer cette formation ?')) {
      onUpdateCourses(courses.filter(c => c.id !== id));
    }
  };

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Parse prerequisites from comma-separated string
    const prerequisites = newCourse.prerequisitesRaw
      .split(',')
      .map(p => p.trim())
      .filter(p => p !== '');

    const courseToAdd: Course = {
      id: newCourse.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
      title: newCourse.title,
      description: newCourse.description,
      category: newCourse.category,
      icon: newCourse.icon,
      duration: newCourse.duration,
      longDescription: newCourse.longDescription,
      prerequisites: prerequisites,
      instructor: newCourse.instructor
    };

    onUpdateCourses([...courses, courseToAdd]);
    setIsAddModalOpen(false);
    
    // Reset form
    setNewCourse({
      title: '',
      description: '',
      category: 'Tech',
      icon: 'code',
      duration: '',
      longDescription: '',
      prerequisitesRaw: '',
      instructor: { name: '', role: '', bio: '', image: 'https://i.pravatar.cc/150?u=new' }
    });
  };

  const filteredSubs = subs.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.courseTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header Dashboard */}
        <header className="mb-10 bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-blue-600 mb-2">
              <LayoutDashboard size={20} />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Tableau de Bord</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Espace Administration</h1>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('subs')}
              className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all ${
                activeTab === 'subs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Users size={18} /> Inscriptions
            </button>
            <button 
              onClick={() => setActiveTab('courses')}
              className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all ${
                activeTab === 'courses' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <BookOpen size={18} /> Formations
            </button>
          </div>
        </header>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Total Inscriptions</p>
            <p className="text-4xl font-black text-slate-900">{subs.length}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Formations Actives</p>
            <p className="text-4xl font-black text-slate-900">{courses.length}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Nouveaux ce mois</p>
            <p className="text-4xl font-black text-blue-600">
              {subs.filter(s => new Date(s.date).getMonth() === new Date().getMonth()).length}
            </p>
          </div>
        </div>

        {/* Search & Actions Bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
            />
          </div>
          
          {activeTab === 'courses' && (
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="w-full md:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl"
            >
              <Plus size={20} /> Nouvelle Formation
            </button>
          )}
        </div>

        {/* Content Table / Grid */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          {activeTab === 'subs' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Étudiant</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Formation</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Contact</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Date</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSubs.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-black">
                            {sub.name.charAt(0)}
                          </div>
                          <span className="font-bold text-slate-900">{sub.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                          {sub.courseTitle}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                            <Mail size={12} /> {sub.email}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                            <Phone size={12} /> {sub.phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs text-slate-400 font-bold">
                          {new Date(sub.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <button 
                          onClick={() => handleDeleteSub(sub.id)}
                          className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredSubs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-medium italic">
                        Aucune inscription trouvée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                      <IconRenderer icon={course.icon} className="w-6 h-6" />
                    </div>
                    <button 
                      onClick={() => handleDeleteCourse(course.id)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{course.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-4 flex-grow">{course.description}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200/50">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{course.category}</span>
                    <span className="text-[10px] font-bold text-slate-400">{course.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Course Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity duration-300" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="relative w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-300">
            
            {/* Modal Header */}
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <Plus size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Nouvelle Formation</h3>
                  <p className="text-slate-500 text-sm font-medium">Remplissez les détails pour publier un nouveau programme.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)} 
                className="p-3 text-slate-400 hover:text-slate-900 hover:bg-white rounded-2xl transition-all shadow-sm group"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>
            
            {/* Modal Content - Form */}
            <form onSubmit={handleAddCourse} className="p-8 space-y-10 overflow-y-auto no-scrollbar">
              
              {/* Section 1: Informations Générales */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-blue-600">
                  <BookOpen size={18} />
                  <span className="text-xs font-black uppercase tracking-widest">Informations Générales</span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Titre de la formation</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Ex: Expert en Intelligence Artificielle"
                      value={newCourse.title} 
                      onChange={e => setNewCourse({...newCourse, title: e.target.value})} 
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-slate-900" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Catégorie</label>
                    <select 
                      value={newCourse.category} 
                      onChange={e => setNewCourse({...newCourse, category: e.target.value as CourseCategory})} 
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-slate-900 appearance-none"
                    >
                      <option value="Tech">Tech</option>
                      <option value="Design">Design</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Audiovisuel">Audiovisuel</option>
                      <option value="Sécurité">Sécurité</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Durée (ex: 8 Semaines)</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="8 Semaines / 3 Mois"
                      value={newCourse.duration} 
                      onChange={e => setNewCourse({...newCourse, duration: e.target.value})} 
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-slate-900" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Icône (Identifiant Lucide)</label>
                    <select 
                      value={newCourse.icon} 
                      onChange={e => setNewCourse({...newCourse, icon: e.target.value})} 
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-slate-900"
                    >
                      <option value="code">Code / Développement</option>
                      <option value="monetize">Monétisation / Finance</option>
                      <option value="app">Mobile App</option>
                      <option value="users">Community Management</option>
                      <option value="palette">Graphisme / Palette</option>
                      <option value="motion">Motion / Film</option>
                      <option value="mic">Son / Audio</option>
                      <option value="cctv">Sécurité / CCTV</option>
                      <option value="video">Vidéo / Caméra</option>
                      <option value="bot">IA / Bot</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Description Courte (Accroche)</label>
                  <textarea 
                    required 
                    rows={2} 
                    placeholder="Une courte phrase pour attirer l'attention..."
                    value={newCourse.description} 
                    onChange={e => setNewCourse({...newCourse, description: e.target.value})} 
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900 resize-none" 
                  />
                </div>
              </div>

              {/* Section 2: Contenu Détaillé */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-blue-600">
                  <ClipboardList size={18} />
                  <span className="text-xs font-black uppercase tracking-widest">Détails du Programme</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Description Complète (Longue)</label>
                  <textarea 
                    required 
                    rows={4} 
                    placeholder="Détaillez le contenu, les objectifs et ce que l'étudiant va apprendre..."
                    value={newCourse.longDescription} 
                    onChange={e => setNewCourse({...newCourse, longDescription: e.target.value})} 
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900 resize-none" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Prérequis (séparés par des virgules)</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Ordinateur portable, Bases en HTML, Curiosité..."
                    value={newCourse.prerequisitesRaw} 
                    onChange={e => setNewCourse({...newCourse, prerequisitesRaw: e.target.value})} 
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900" 
                  />
                </div>
              </div>

              {/* Section 3: Formateur */}
              <div className="space-y-6 bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-2 text-blue-600">
                  <UserCircle size={18} />
                  <span className="text-xs font-black uppercase tracking-widest">Informations du Formateur</span>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Nom du Formateur</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Nom Complet"
                      value={newCourse.instructor.name} 
                      onChange={e => setNewCourse({...newCourse, instructor: {...newCourse.instructor, name: e.target.value}})} 
                      className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-slate-900 shadow-sm" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Rôle / Spécialité</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Ex: Senior UI/UX Designer"
                      value={newCourse.instructor.role} 
                      onChange={e => setNewCourse({...newCourse, instructor: {...newCourse.instructor, role: e.target.value}})} 
                      className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-slate-900 shadow-sm" 
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Bio du Formateur</label>
                  <textarea 
                    required 
                    rows={2} 
                    placeholder="Expérience, parcours, passions..."
                    value={newCourse.instructor.bio} 
                    onChange={e => setNewCourse({...newCourse, instructor: {...newCourse.instructor, bio: e.target.value}})} 
                    className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900 resize-none shadow-sm" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Lien Image (Avatar)</label>
                  <input 
                    type="text" 
                    placeholder="URL de l'image (optionnel)"
                    value={newCourse.instructor.image} 
                    onChange={e => setNewCourse({...newCourse, instructor: {...newCourse.instructor, image: e.target.value}})} 
                    className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900 shadow-sm" 
                  />
                </div>
              </div>

              {/* Modal Footer - Actions */}
              <div className="pt-10 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                <button 
                  type="submit" 
                  className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 group active:scale-95"
                >
                  <Save size={24} className="group-hover:scale-110 transition-transform" /> 
                  Créer et Publier
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)} 
                  className="px-10 py-5 bg-slate-100 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all active:scale-95"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
