import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Badge from '../ui/Badge';

/** ArticleCard — Prompt 11 */
const ArticleCard = ({
  article = {},
  featured = false,
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    title = 'How to Manage Blood Pressure Naturally',
    excerpt = 'Learn practical lifestyle changes that help keep your blood pressure within a healthy range.',
    category = 'Cardiology',
    author = 'Dr. Priya Sharma',
    date = '12 May 2025',
    readTime = '5 min read',
    coverImage,
    slug = '#',
  } = article;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onClick={() => navigate(`/blog/${slug}`)}
      className={`bg-white dark:bg-darkSurface border border-zinc-100 dark:border-darkBorder rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-md transition-all cursor-pointer group ${className}`}
    >
      {/* Cover image */}
      <div className="relative overflow-hidden aspect-video bg-zinc-100 dark:bg-darkBorder">
        {coverImage ? (
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-teal-100 to-indigo-100 dark:from-teal-900/30 dark:to-indigo-900/30 flex items-center justify-center">
            <span className="text-4xl opacity-30">📄</span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="teal">{category}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-zinc-900 dark:text-white text-base leading-snug group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
          {excerpt}
        </p>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100 dark:border-darkBorder">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
              <User className="h-3 w-3 text-teal-600" />
            </div>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">{author}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Clock className="h-3 w-3" />
            <span>{readTime}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ArticleCard;
export { ArticleCard };
