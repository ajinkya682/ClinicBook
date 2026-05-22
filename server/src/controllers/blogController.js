import Article from '../models/Article.js';
import redisClient from '../services/redis.js';
import AppError from '../utils/AppError.js';

/**
 * 1. getPublishedArticles
 * Accepts page, limit, category, tag query parameters.
 * Excludes article body 'content' from list view response.
 * Caches in Redis for 300 seconds (5 minutes).
 */
export const getPublishedArticles = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '10', 10);
    const category = req.query.category || '';
    const tag = req.query.tag || '';
    const search = req.query.search || '';

    // Create a precise cache key reflecting pagination and filters
    const cacheKey = `blog:articles:page_${page}:limit_${limit}:cat_${category || 'all'}:tag_${tag || 'all'}:search_${search || 'none'}`;

    // Try fetching from Redis cache first (only if search is empty to avoid large query cache maps)
    if (!search) {
      try {
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) {
          console.log(`[REDIS CACHE] Cache hit for ${cacheKey}`);
          return res.status(200).json({
            success: true,
            fromCache: true,
            ...JSON.parse(cachedData),
          });
        }
      } catch (cacheError) {
        console.warn('[REDIS WARNING] Failed to read from Redis cache:', cacheError.message);
      }
    }

    // Build the query
    const query = { isPublished: true };
    if (category && category !== 'All') {
      query.category = category;
    }
    if (tag) {
      query.tags = tag;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    // Fetch total matching count
    const totalCount = await Article.countDocuments(query);

    // Query Articles excluding content for light lists
    const articles = await Article.find(query)
      .select('-content')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit);

    const resultPayload = {
      articles,
      totalCount,
      page,
      limit,
      totalPages: Math.ceil(totalCount / limit),
    };

    // Cache the result payload inside Redis with 300 seconds expiration
    try {
      await redisClient.set(cacheKey, JSON.stringify(resultPayload), 'EX', 300);
      console.log(`[REDIS CACHE] Cache written successfully for key: ${cacheKey}`);
    } catch (cacheError) {
      console.warn('[REDIS WARNING] Failed to write to Redis cache:', cacheError.message);
    }

    return res.status(200).json({
      success: true,
      fromCache: false,
      ...resultPayload,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 2. getArticleBySlug
 * Accepts slug. Increments views. Returns full article and 3 related articles.
 */
export const getArticleBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Find target published article
    const article = await Article.findOne({ slug, isPublished: true });
    if (!article) {
      return next(new AppError('No published article found with that slug address.', 404));
    }

    // Increment views counter
    article.views += 1;
    await article.save();

    // Query 3 related articles based on matching tags or category (excluding current article)
    const relatedArticles = await Article.find({
      _id: { $ne: article._id },
      isPublished: true,
      $or: [
        { tags: { $in: article.tags } },
        { category: article.category },
      ],
    })
      .select('-content')
      .sort({ publishedAt: -1 })
      .limit(3);

    return res.status(200).json({
      success: true,
      article,
      relatedArticles,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 3. getFeaturedArticle
 * Returns the most recent article where isFeatured is true and featuredUntil is in the future.
 */
export const getFeaturedArticle = async (req, res, next) => {
  try {
    const today = new Date();
    
    // Find featured article
    const featuredArticle = await Article.findOne({
      isPublished: true,
      isFeatured: true,
      $or: [
        { featuredUntil: { $exists: false } },
        { featuredUntil: null },
        { featuredUntil: { $gt: today } },
      ],
    }).sort({ publishedAt: -1 });

    if (!featuredArticle) {
      return res.status(200).json({
        success: true,
        message: 'No active featured article currently found.',
        article: null,
      });
    }

    return res.status(200).json({
      success: true,
      article: featuredArticle,
    });
  } catch (error) {
    next(error);
  }
};
