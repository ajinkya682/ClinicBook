import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { HelpCircle, Sparkles, BookOpen, DollarSign, Video, Wrench, Activity, ChevronRight, HelpCircle as HelpIcon, ArrowLeft } from 'lucide-react';
import { HELP_CATEGORIES } from './helpContent';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const HelpPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeCategorySlug = searchParams.get('category') || '';

  // Match icon name string to Lucide icon components
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="h-6 w-6 text-teal-500" />;
      case 'BookOpen':
        return <BookOpen className="h-6 w-6 text-indigo-500" />;
      case 'DollarSign':
        return <DollarSign className="h-6 w-6 text-emerald-500" />;
      case 'Video':
        return <Video className="h-6 w-6 text-rose-500" />;
      case 'Tool':
        return <Wrench className="h-6 w-6 text-amber-500" />;
      case 'Activity':
        return <Activity className="h-6 w-6 text-blue-500" />;
      default:
        return <HelpCircle className="h-6 w-6 text-slate-500" />;
    }
  };

  const selectedCategory = HELP_CATEGORIES.find((cat) => cat.slug === activeCategorySlug);

  return (
    <WebsiteLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left bg-white dark:bg-slate-900 transition-colors duration-300 min-h-[60vh]">
        
        {/* Header Title */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block mb-2">Self Helpdesk</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              ClinicBook Help Center
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Find instant answers for registration, payment checkouts, consult slots, WebRTC testing, and WhatsApp booking tools.
            </p>
          </div>

          {activeCategorySlug && (
            <button
              onClick={() => navigate('/help')}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-450 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Categories
            </button>
          )}
        </div>

        {/* CONDITION 1: Specific Category Selected -> Render article lists */}
        {activeCategorySlug && selectedCategory ? (
          <div className="space-y-8 max-w-3xl">
            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 flex items-center gap-4">
              <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850">
                {getCategoryIcon(selectedCategory.iconName)}
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {selectedCategory.name}
                </h2>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">
                  Showing {selectedCategory.count} helper articles
                </p>
              </div>
            </div>

            {/* List of articles */}
            <div className="space-y-3">
              {selectedCategory.articles.map((art) => (
                <div
                  key={art.slug}
                  onClick={() => navigate(`/help/${art.slug}`)}
                  className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-150 dark:border-slate-800/80 hover:border-teal-500/50 hover:bg-slate-50 dark:hover:bg-slate-950 cursor-pointer transition-all flex items-center justify-between shadow-sm group"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="h-2 w-2 rounded-full bg-teal-500 group-hover:scale-125 transition-transform" />
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-teal-600 dark:group-hover:text-teal-400">
                      {art.title}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-teal-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* CONDITION 2: No Category Selected -> Render categories grid cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HELP_CATEGORIES.map((cat) => (
              <div
                key={cat.slug}
                onClick={() => navigate(`/help?category=${cat.slug}`)}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-6 hover:shadow-md transition-shadow cursor-pointer text-left space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850 inline-block">
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                      Instant assistance guides covering configuration logs.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200/30 dark:border-slate-900/60 mt-6 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">{cat.count} Articles</span>
                  <span className="text-teal-600 dark:text-teal-400 font-bold group-hover:underline flex items-center gap-0.5">
                    Browse
                    <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </WebsiteLayout>
  );
};

export default HelpPage;
export { HelpPage };
