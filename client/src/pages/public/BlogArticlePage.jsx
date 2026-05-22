import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';
import { Clock, User, ArrowLeft, Share2, Calendar, Phone, CheckCircle } from 'lucide-react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

// Mock Backup Article matching detailed implementation rules
const MOCK_ARTICLE = {
  title: 'Understanding Heart Health & Hypertension Reductions',
  description: 'Learn the primary triggers behind cardiovascular hypertension and direct lifestyle improvements for active heart longevity.',
  category: 'Heart Health',
  content: `
    <h2>The Silent Pandemic of Hypertension</h2>
    <p>Hypertension, commonly termed high blood pressure, affects millions globally. In India alone, cardiac distress represents one of the leading markers of hospitalizations. Yet, because hypertension displays zero initial symptoms, it is widely referred to by physicians as a silent killer.</p>
    
    <h2>Identifying Primary Cardiovascular Triggers</h2>
    <p>Hypertensive episodes are strongly associated with dietary salt overrides, high stress retention, low activity parameters, and family histories. When salt volumes accumulate, fluid retention causes blood vessel margins to narrow, forcing the heart to exert greater pumping metrics.</p>
    
    <h2>Dermatology & Skin Manifestations</h2>
    <p>Though cardiorespiratory factors are core, critical microcirculation failures can manifest in skin elasticity loss, dry patches, or capillary breaks. Comprehensive care syncing both internal cardiology and external skin cellular checks prevents compounding failures.</p>
    
    <h2>Dermatologist Approved Heart Habits</h2>
    <p>Practicing high-fiber eating habits, limiting sodium intakes to under 2,000mg daily, and engaging in 30 minutes of aerobic exercise are verified habits to secure vessel integrity.</p>
  `,
  coverImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80',
  authorName: 'Dr. Priya Sharma',
  authorImage: 'PS',
  publishedAt: '2026-05-18T10:00:00Z',
  readTime: 6,
  tags: ['Hypertension', 'Cardiology', 'Wellness'],
  metaTitle: 'Hypertension and Heart Health Guide | ClinicBook',
  metaDescription: 'Read our comprehensive cardiologist-verified guide to hypertension reductions and cardiovascular care.',
};

const MOCK_DOCTORS = [
  {
    name: 'Dr. Priya Sharma',
    specialty: 'Cardiology',
    fees: 800,
    experience: '12 Years',
    avatar: 'PS',
    clinic: 'Fortis Cardiac Care, New Delhi',
  },
  {
    name: 'Dr. Anil Kher',
    specialty: 'Dermatology',
    fees: 600,
    experience: '9 Years',
    avatar: 'AK',
    clinic: 'Skin Integrity Studio, Mumbai',
  },
  {
    name: 'Dr. Ananya Ray',
    specialty: 'Pediatrics',
    fees: 500,
    experience: '8 Years',
    avatar: 'AR',
    clinic: 'Little Angels Polyclinic, Bengaluru',
  },
];

const BlogArticlePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [toc, setToc] = useState([]);

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // 1. Scroll event listeners (Reading progress & parallax)
  useEffect(() => {
    const handleScroll = () => {
      // Reading Progress Calculation
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Parallax scroll calculation
      setParallaxY(scrollTop * 0.18);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Query Article Slug details
  useEffect(() => {
    const fetchArticleDetails = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/blog/articles/${slug}`);
        if (response.data?.success && response.data.article) {
          const art = response.data.article;
          setArticle(art);
          setRelatedArticles(response.data.relatedArticles || []);
          parseTOC(art.content);
          fetchMatchingDoctors(art.category);
        } else {
          loadMocks();
        }
      } catch (err) {
        console.warn('[API WARNING] Fetching article slug failed, loading high-fidelity mock:', err.message);
        loadMocks();
      }
    };

    const loadMocks = () => {
      setArticle(MOCK_ARTICLE);
      setRelatedArticles([]);
      parseTOC(MOCK_ARTICLE.content);
      fetchMatchingDoctors(MOCK_ARTICLE.category);
    };

    fetchArticleDetails();
  }, [slug]);

  // 3. Programmatically parse h2 tags for TOC
  const parseTOC = (htmlString) => {
    if (!htmlString) return;
    
    // Quick regex search extracting all <h2>...</h2> contents
    const regex = /<h2>(.*?)<\/h2>/g;
    const extracted = [];
    let match;
    let index = 1;

    while ((match = regex.exec(htmlString)) !== null) {
      const text = match[1].replace(/<\/?[^>]+(>|$)/g, ''); // strip any nested tags
      const id = `toc-anchor-${index}`;
      extracted.push({ id, text });
      index++;
    }

    setToc(extracted);
  };

  // 4. Inject ID attributes to rendered HTML h2 tags seamlessly
  const getProcessedHTML = () => {
    if (!article || !article.content) return '';
    let html = article.content;
    let index = 1;

    // Replace <h2> tags sequentially with matching anchor IDs
    html = html.replace(/<h2>/g, () => {
      const id = `toc-anchor-${index}`;
      index++;
      return `<h2 id="${id}" class="scroll-mt-28 text-2xl font-black text-slate-900 dark:text-white mt-8 mb-4 border-b border-slate-100 dark:border-slate-850 pb-2">`;
    });

    return html;
  };

  // 5. Fetch doctor specialist recommendations
  const fetchMatchingDoctors = (category) => {
    // Map blog categories to clinical doctor specialties
    const mapping = {
      'Heart Health': 'Cardiology',
      'Skin Care': 'Dermatology',
      'Child Health': 'Pediatrics',
      'Women\'s Health': 'Gynecology',
      'Mental Health': 'Psychiatry',
      'Diabetes': 'Endocrinology',
      'Orthopedics': 'Orthopedics',
      'Eye Care': 'Ophthalmology',
    };

    const targetSpecialty = mapping[category] || 'General Physician';
    const matches = MOCK_DOCTORS.filter((d) => d.specialty === targetSpecialty);

    // Fallback if no specific matches
    if (matches.length === 0) {
      setDoctors(MOCK_DOCTORS.slice(0, 2));
    } else {
      setDoctors(matches);
    }
  };

  const handleScrollToAnchor = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article?.title,
        text: article?.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Article link copied to clipboard!');
    }
  };

  if (!article) {
    return (
      <WebsiteLayout>
        <div className="py-24 text-center">
          <span className="h-6 w-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin inline-block" />
        </div>
      </WebsiteLayout>
    );
  }

  return (
    <WebsiteLayout>
      <div className="relative">
        
        {/* A. Fixed Reading Progress Bar at the very top */}
        <div
          className="fixed top-0 left-0 right-0 h-[3px] bg-teal-500 z-50 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />

        {/* B. SEO Helmet injection */}
        <Helmet>
          <title>{article.metaTitle || article.title}</title>
          <meta name="description" content={article.metaDescription || article.description} />
          <meta property="og:title" content={article.title} />
          <meta property="og:description" content={article.description} />
          <meta property="og:image" content={article.coverImage} />
          <meta property="og:type" content="article" />
        </Helmet>

        {/* C. Parallax Cover Banner Header */}
        <div className="relative h-[300px] sm:h-[420px] overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/60 z-10" />
          <img
            src={article.coverImage}
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover z-0"
            style={{ transform: `translateY(${parallaxY}px) scale(1.05)` }}
          />
          <div className="absolute inset-0 z-20 flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 text-left w-full">
              <button
                onClick={() => navigate('/blog')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/80 hover:bg-slate-950 text-white text-xs font-bold rounded-lg mb-6 border border-slate-800 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Journal
              </button>
            </div>
          </div>
        </div>

        {/* D. Main Article Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT: Sticky TOC & Share Widget (Desktop Only) */}
            <aside className="lg:col-span-3 sticky top-28 space-y-6 hidden lg:block">
              {toc.length > 0 && (
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 p-5 rounded-2xl">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5">
                    On This Page
                  </h4>
                  <nav className="space-y-2.5">
                    {toc.map((sec) => (
                      <button
                        key={sec.id}
                        onClick={() => handleScrollToAnchor(sec.id)}
                        className="w-full text-left text-xs text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 font-bold transition-colors focus:outline-none block py-0.5 border-l-2 border-transparent pl-2.5 hover:border-teal-500"
                      >
                        {sec.text}
                      </button>
                    ))}
                  </nav>
                </div>
              )}

              <button
                onClick={handleShare}
                className="w-full py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-600 dark:text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Share2 className="h-4 w-4" />
                Share Publication
              </button>
            </aside>

            {/* CENTER: Main Core Article Text */}
            <article className="lg:col-span-6 space-y-8">
              
              {/* Category & Header details */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-md border border-teal-200/50 dark:border-teal-900/50">
                  {article.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {article.title}
                </h1>
              </div>

              {/* Author metadata details card */}
              <div className="flex items-center justify-between border-y border-slate-100 dark:border-slate-850 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-teal-600/10 border border-teal-500/25 flex items-center justify-center font-bold text-teal-600 dark:text-teal-400">
                    {article.authorImage || 'AS'}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white leading-none">
                      {article.authorName}
                    </h5>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                      Published &bull; {new Date(article.publishedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}m read
                  </span>
                </div>
              </div>

              {/* Rich HTML body rendered prose-style */}
              <div
                className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ __html: getProcessedHTML() }}
              />

            </article>

            {/* RIGHT: Doctors recommendation widgets cards */}
            <aside className="lg:col-span-3 space-y-6">
              <h4 className="text-sm font-black text-slate-900 dark:text-white border-l-4 border-teal-500 pl-2 text-left uppercase tracking-wider">
                Recommended Doctors
              </h4>

              <div className="space-y-4">
                {doctors.map((doc, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800/80 rounded-2xl p-5 text-left space-y-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-500 text-white font-black flex items-center justify-center text-sm shadow-md">
                        {doc.avatar}
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                          {doc.name}
                        </h5>
                        <p className="text-[10px] text-teal-600 dark:text-teal-400 font-bold mt-0.5">
                          {doc.specialty} Specialist
                        </p>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-400 space-y-1 font-semibold">
                      <p>&bull; {doc.experience} Experience</p>
                      <p>&bull; {doc.clinic}</p>
                    </div>

                    <hr className="border-slate-200/50 dark:border-slate-900" />

                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-bold">FEES</span>
                        <span className="text-sm font-black text-slate-900 dark:text-white">₹{doc.fees}</span>
                      </div>

                      <button
                        onClick={() => navigate('/login')}
                        className="px-4.5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl transition-all shadow shadow-teal-500/5 hover:scale-[1.01]"
                      >
                        Secure Slot
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </aside>

          </div>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default BlogArticlePage;
export { BlogArticlePage };
