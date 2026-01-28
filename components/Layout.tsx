
import React from 'react';
import { BookOpen, GraduationCap, Info, MessageSquare, Menu, X } from 'lucide-react';
import { APP_NAME, LEARNING_RESOURCES } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-100">
            <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
              <GraduationCap className="w-6 h-6" />
              {APP_NAME}
            </h1>
          </div>

          <nav className="flex-1 p-4 space-y-8 overflow-y-auto">
            <section>
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Navigation</h2>
              <div className="space-y-1">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-indigo-600 bg-indigo-50 rounded-lg font-medium">
                  <MessageSquare className="w-5 h-5" />
                  Chat Assistant
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Further Learning</h2>
              <div className="space-y-4">
                {LEARNING_RESOURCES.map((resource, idx) => (
                  <a 
                    key={idx}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 rounded-lg border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {resource.type === 'course' ? (
                        <GraduationCap className="w-4 h-4 text-indigo-500" />
                      ) : (
                        <BookOpen className="w-4 h-4 text-emerald-500" />
                      )}
                      <span className="text-sm font-semibold group-hover:text-indigo-600">{resource.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {resource.description}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            <section className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-slate-600 mb-2">
                <Info className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-tight">Scope</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed italic">
                This assistant is strictly dedicated to AI educational content. Non-AI queries will be gracefully declined.
              </p>
            </section>
          </nav>

          <div className="p-4 border-t border-slate-100 text-center">
            <p className="text-[10px] text-slate-400">© 2024 AI For The Newbies</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative min-w-0">
        {/* Header (Mobile) */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-10">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold text-indigo-600">{APP_NAME}</h1>
          <div className="w-10" /> {/* Spacer */}
        </header>

        {children}
      </main>
    </div>
  );
};

export default Layout;
