import express from 'express';
import { 
  getPublishedArticles, 
  getArticleBySlug, 
  getFeaturedArticle 
} from '../controllers/blogController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * 1. GET /api/blog/articles
 * Lists all published articles with category and tag filters
 */
router.get('/articles', optionalAuth, getPublishedArticles);

/**
 * 2. GET /api/blog/featured
 * Returns the active featured article for main listing header
 */
router.get('/featured', optionalAuth, getFeaturedArticle);

/**
 * 3. GET /api/blog/articles/:slug
 * Retrieves a detailed article record and increment views count
 */
router.get('/articles/:slug', optionalAuth, getArticleBySlug);

export default router;
export { router as blogRouter };
