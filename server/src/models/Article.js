import mongoose from 'mongoose';
import slugify from 'slugify';

const ArticleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Article title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    coverImageUrl: {
      type: String,
    },
    coverImagePublicId: {
      type: String,
    },
    content: {
      type: String,
      required: [true, 'Article body content is required'],
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'Author ID is required'],
    },
    authorName: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
    },
    authorPhoto: {
      type: String,
    },
    category: {
      type: String,
      enum: ['Wellness', 'Nutrition', 'Cardiology', 'Pediatrics', 'MentalHealth', 'Dermatology', 'Other'],
      required: [true, 'Category is required'],
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    readTimeMinutes: {
      type: Number,
      default: 3,
    },
    views: {
      type: Number,
      default: 0,
    },
    uniqueViews: {
      type: Number,
      default: 0,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    isPublished: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
    },
    metaTitle: {
      type: String,
      trim: true,
    },
    metaDescription: {
      type: String,
      trim: true,
    },
    relatedArticles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Article',
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    featuredUntil: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save slug generator hook
ArticleSchema.pre('save', async function (next) {
  if (!this.isModified('title')) {
    return next();
  }

  try {
    const baseSlug = slugify(this.title, { lowercase: true, strict: true });
    let proposedSlug = baseSlug;
    let counter = 1;
    let isUnique = false;

    while (!isUnique) {
      const exists = await mongoose.models.Article.findOne({ slug: proposedSlug });
      if (!exists || exists._id.equals(this._id)) {
        isUnique = true;
      } else {
        proposedSlug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    this.slug = proposedSlug;
    next();
  } catch (error) {
    next(error);
  }
});

// Indexes configuration
ArticleSchema.index({ title: 'text', content: 'text' });
ArticleSchema.index({ slug: 1 }, { unique: true });

const Article = mongoose.model('Article', ArticleSchema);

export default Article;
export { Article };
