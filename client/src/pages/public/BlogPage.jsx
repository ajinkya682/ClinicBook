import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import axios from 'axios';
import { Search, BookOpen, Clock, User, ArrowRight } from 'lucide-react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

// Mock/Simulated default backup articles to guarantee beautiful visual hydration
const BACKUP_ARTICLES = [
  {
    _id: '1',
    title: 'Understanding Heart Health & Hypertension Reductions',
    slug: 'understanding-heart-health-hypertension',
    description: 'Learn the primary triggers behind cardiovascular hypertension and direct lifestyle improvements for active heart longevity.',
    category: 'Heart Health',
    coverImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
    authorName: 'Dr. Priya Sharma',
    authorImage: 'PS',
    publishedAt: '2026-05-18T10:00:00Z',
    readTime: 6,
    isFeatured: true,
  },
  {
    _id: '2',
    title: 'Advanced Skin Care Protocols For Indian Seasons',
    slug: 'advanced-skin-care-protocols',
    description: 'Demystifying seasonal humidity filters, UV sunblocks, and dermatologist recommended skin hydration habits.',
    category: 'Skin Care',
    coverImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    authorName: 'Dr. Priya Sharma',
    authorImage: 'PS',
    publishedAt: '2026-05-15T12:00:00Z',
    readTime: 5,
  },
  {
    _id: '3',
    title: 'Navigating Childhood Vaccinations Checklist',
    slug: 'navigating-childhood-vaccinations',
    description: 'A complete parent guide checklist mapping mandatory immunizations and schedule timelines from birth to five years.',
    category: 'Child Health',
    coverImage: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
    authorName: 'Dr. Ananya Ray',
    authorImage: 'AR',
    publishedAt: '2026-05-12T09:30:00Z',
    readTime: 8,
  },
  {
    _id: '4',
    title: 'Managing Diabetes: The Low-GI Diet Principles',
    slug: 'managing-diabetes-low-gi-diet',
    description: 'Essential nutritional breakdowns and plate balancing guidelines for insulin control and glycemic stability.',
    category: 'Diabetes',
    coverImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
    authorName: 'Dr. Suresh Mehta',
    authorImage: 'SM',
    publishedAt: '2026-05-10T14:00:00Z',
    readTime: 7,
  },
];

const BlogPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  const queryParam = searchParams.get('q') || '';

  const [articles, setArticles] = useState([]);
  const [featuredArticle, setFeaturedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  const categories = [
    'All',
    'Heart Health',
    'Skin Care',
    'Child Health',
    'Mental Health',
    'Diabetes',
    'Women\'s Health',
    'Orthopedics',
    'Eye Care',
    'General Wellness',
    'News',
  ];

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // 1. Debounced search handle
  const debounceTimerRef = useRef(null);

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      const params = {};
      if (categoryParam && categoryParam !== 'All') params.category = categoryParam;
      if (searchQuery) params.q = searchQuery;
      setSearchParams(params);
      
      // Reset lists and query page 1
      setPage(1);
      fetchArticles(1, true);
    }, 450);

    return () => clearTimeout(debounceTimerRef.current);
  }, [searchQuery, categoryParam]);

  // 2. Fetch API or Fallback seamlessly
  const fetchArticles = async (pageNum, resetList = false) => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/blog/articles`, {
        params: {
          page: pageNum,
          limit: 6,
          category: categoryParam === 'All' ? '' : categoryParam,
          search: searchQuery,
        },
      });

      if (response.data?.success) {
        const fetchedList = response.data.articles || [];
        
        // Append or override
        if (resetList) {
          setArticles(fetchedList);
        } else {
          setArticles((prev) => [...prev, ...fetchedList]);
        }

        setHasMore(pageNum < response.data.totalPages);
      }
    } catch (err) {
      console.warn('[API WARNING] Fetching blog failed, falling back to clean static simulations:', err.message);
      
      // Apply clean filtered fallback simulation datasets
      let filtered = BACKUP_ARTICLES;
      if (categoryParam !== 'All') {
        filtered = BACKUP_ARTICLES.filter((a) => a.category === categoryParam);
      }
      if (searchQuery) {
        filtered = filtered.filter(
          (a) =>
            a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setArticles(filtered);
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Query Featured Header once
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/blog/featured`);
        if (response.data?.success && response.data.article) {
          setFeaturedArticle(response.data.article);
        } else {
          setFeaturedArticle(BACKUP_ARTICLES.find((a) => a.isFeatured) || null);
        }
      } catch (err) {
        setFeaturedArticle(BACKUP_ARTICLES.find((a) => a.isFeatured) || null);
      }
    };
    fetchFeatured();
  }, []);

  // 4. Infinite scroll react-intersection-observer setup
  const { ref: sentinelRef, inView } = useInView({
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView && hasMore && !isLoading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchArticles(nextPage);
    }
  }, [inView]);

  const handleCategorySelect = (catName) => {
    const params = {};
    if (catName !== 'All') params.category = catName;
    if (searchQuery) params.q = searchQuery;
    setSearchParams(params);
    setPage(1);
    fetchArticles(1, true);
  };

  return (
    <WebsiteLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left bg-white dark:bg-slate-900 transition-colors duration-300">
        
        {/* Title Block & Search Box */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
          <div>
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block mb-2">Platform Journals</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Medical Insights & Journals
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Dermatologist reviews, cardiology guides, lifestyle tips, and clinical news written by certified experts.
            </p>
          </div>

          {/* Search Input Box */}
          <div className="relative max-w-sm w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search medical articles..."
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 pl-11 pr-4 py-3 rounded-2xl text-sm focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
            />
          </div>
        </div>

        {/* Category horizontal scrolling chips filter bar */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 mb-10 scrollbar-none whitespace-nowrap mask-gradient-marquee">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all focus:outline-none border ${
                categoryParam === cat
                  ? 'bg-teal-600 border-teal-600 text-white shadow-md shadow-teal-500/10'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FEATURED ARTICLES HERO HEADER (Render only if searching/filters are empty or on Page 1) */}
        {page === 1 && !searchQuery && categoryParam === 'All' && featuredArticle && (
          <div
            onClick={() => navigate(`/blog/${featuredArticle.slug}`)}
            className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden mb-16 shadow-lg hover:shadow-xl transition-shadow cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-0"
          >
            {/* Featured Image */}
            <div className="lg:col-span-7 h-64 sm:h-96 relative">
              <img
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-teal-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md z-10">
                Featured Article
              </span>
            </div>

            {/* Featured Details */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between text-left space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3 py-1 rounded-md">
                  {featuredArticle.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {featuredArticle.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-200/30 dark:border-slate-850">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-teal-600/10 flex items-center justify-center font-bold text-xs text-teal-600 dark:text-teal-400">
                    {featuredArticle.authorImage || 'AS'}
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200 leading-none">
                      {featuredArticle.authorName}
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      {new Date(featuredArticle.publishedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400">
                  <Clock className="h-3.5 w-3.5" />
                  {featuredArticle.readTime} min read
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ARTICLES 3-COLUMN GRID */}
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-6">
            Latest Publications
          </h3>

          {articles.length === 0 ? (
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-2xl p-12 text-center text-slate-500">
              <BookOpen className="h-10 w-10 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-semibold">No medical articles found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <div
                  key={article._id}
                  onClick={() => navigate(`/blog/${article.slug}`)}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl overflow-hidden hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Thumbnail Image */}
                    <div className="aspect-video relative overflow-hidden bg-slate-200">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute left-3 top-3 bg-white/95 dark:bg-slate-900/95 text-teal-600 dark:text-teal-400 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm border border-slate-100 dark:border-slate-850">
                        {article.category}
                      </span>
                    </div>

                    {/* Excerpt Details */}
                    <div className="px-5 space-y-2">
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {article.description}
                      </p>
                    </div>
                  </div>

                  {/* Foot metadata */}
                  <div className="p-5 pt-6 border-t border-slate-200/30 dark:border-slate-900/60 mt-6 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-teal-600/10 flex items-center justify-center font-bold text-[10px] text-teal-600 dark:text-teal-400">
                        {article.authorImage || 'AS'}
                      </div>
                      <span className="text-[10px] font-extrabold text-slate-850 dark:text-slate-300">
                        {article.authorName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                      <Clock className="h-3 w-3" />
                      {article.readTime}m read
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* INFINITE SCROLL INTERSECTION SENTINEL DIV */}
          {hasMore && (
            <div ref={sentinelRef} className="py-12 flex justify-center items-center">
              <span className="h-6 w-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default BlogPage;
export { BlogPage };
