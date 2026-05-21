import express from 'express';
import { body } from 'express-validator';
import multer from 'multer';
import { 
  newsletterSubscribe, 
  submitContactForm, 
  submitCareerApplication 
} from '../controllers/leadController.js';

const router = express.Router();

// Configure Multer for PDF resume uploads in memory storage (max 5MB)
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF format resume files are allowed.'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

/**
 * 1. POST /api/leads/newsletter
 * Subscribes user to newsletter
 */
router.post(
  '/newsletter',
  [
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email address.')
      .normalizeEmail(),
  ],
  newsletterSubscribe
);

/**
 * 2. POST /api/leads/contact
 * Subscribes a general contact lead enquiry
 */
router.post(
  '/contact',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Full name is required.')
      .isLength({ max: 100 })
      .withMessage('Name must not exceed 100 characters.'),
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email address.')
      .normalizeEmail(),
    body('phone')
      .optional({ checkFalsy: true })
      .trim()
      .matches(/^[0-9]{10}$/)
      .withMessage('If provided, phone must be a valid 10-digit mobile number.'),
    body('subject')
      .trim()
      .notEmpty()
      .withMessage('Subject is required.')
      .isLength({ max: 150 })
      .withMessage('Subject must not exceed 150 characters.'),
    body('message')
      .trim()
      .notEmpty()
      .withMessage('Message details are required.')
      .isLength({ max: 2000 })
      .withMessage('Message must not exceed 2000 characters.'),
  ],
  submitContactForm
);

/**
 * 3. POST /api/leads/career
 * Receives career application profile and PDF resumes
 */
router.post(
  '/career',
  upload.single('resume'),
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Full name is required.'),
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email address.')
      .normalizeEmail(),
    body('phone')
      .trim()
      .matches(/^[0-9]{10}$/)
      .withMessage('Phone must be a valid 10-digit mobile number.'),
    body('linkedinUrl')
      .optional({ checkFalsy: true })
      .trim()
      .isURL()
      .withMessage('Please provide a valid LinkedIn URL.'),
    body('positionTitle')
      .trim()
      .notEmpty()
      .withMessage('Position title is required.'),
    body('coverNote')
      .optional()
      .trim(),
  ],
  submitCareerApplication
);

export default router;
export { router as leadRouter };
