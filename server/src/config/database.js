import mongoose from 'mongoose';
import config from './config.js';
import ClinicOwner from '../models/ClinicOwner.js';
import Plan from '../models/Plan.js';
import Settings from '../models/Settings.js';

// Setup connection options with keepAlive and timeout guidelines
const MONGO_OPTIONS = {
  autoIndex: true,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4, // Force IPv4
};

/**
 * Super Admin & Default Configurations Database Seeder
 */
const seedDatabase = async () => {
  try {
    console.log('[SEEDER] Scanning database collections for base platform assets...');

    // 1. Verify and Seed Super Admin
    const superAdminEmail = 'admin@clinicbook.com';
    const adminExists = await ClinicOwner.findOne({ email: superAdminEmail });

    if (!adminExists) {
      console.log('[SEEDER] Super Admin account not found. Instantiating fresh profile...');
      const defaultAdmin = new ClinicOwner({
        name: 'ClinicBook Super Admin',
        email: superAdminEmail,
        password: 'SuperAdminSecurePassword123!', // Hashed automatically by the mongoose pre-save hook
        phone: '9999999999',
        role: 'super_admin',
        isEmailVerified: true,
        isVerified: true,
        verificationStatus: 'approved',
      });
      await defaultAdmin.save();
      console.log('[SEEDER] Super Admin profile seeded successfully.');
    } else {
      console.log('[SEEDER] Super Admin record validated.');
    }

    // 2. Verify and Seed Base Subscription Plans
    const plansCount = await Plan.countDocuments();
    if (plansCount === 0) {
      console.log('[SEEDER] Cataloging primary subscription structures...');
      
      const defaultPlans = [
        {
          name: 'Starter Plan',
          displayName: 'Starter Plan',
          tagline: 'Ideal for independent doctor clinics organizing active schedules.',
          targetUserType: 'clinic',
          monthlyPrice: 1499,
          annualPrice: 1125,
          annualSavingsPercent: 25,
          features: [
            '1 Doctor login account',
            'Real-time live calendar scheduler',
            'Integrated WhatsApp automated bot alerts',
            'Digital clinical records dashboard',
            'Up to 1,000 active patient bookings',
            'Payment gateway integration ready',
          ],
          isPopular: false,
          sortOrder: 1,
          limits: {
            doctorsCount: 1,
            appointmentsPerMonth: 1000,
          },
        },
        {
          name: 'Growth Plan',
          displayName: 'Growth Plan',
          tagline: 'Designed for larger clinics and polyclinics seeking automated queue skip workflows.',
          targetUserType: 'clinic',
          monthlyPrice: 3999,
          annualPrice: 2999,
          annualSavingsPercent: 25,
          features: [
            'Unlimited doctor login accounts',
            'Polyclinic centralized schedule hub',
            'Priority WhatsApp bot automation',
            'Enterprise digital records timeline',
            'Unlimited active patient bookings',
            'Custom hospital portal themes branding',
            'Dedicated account manager assistance',
          ],
          isPopular: true,
          sortOrder: 2,
          limits: {
            doctorsCount: -1,
            appointmentsPerMonth: -1,
          },
        },
        {
          name: 'Bronze (Free)',
          displayName: 'Bronze (Free) Patient',
          tagline: 'Perfect for occasional clinic visits and simple healthcare tracking.',
          targetUserType: 'patient',
          monthlyPrice: 0,
          annualPrice: 0,
          annualSavingsPercent: 0,
          features: [
            'Book 3 slots per month',
            'Standard waiting times',
            'Store up to 5 health documents',
            'Standard clinic consultation fees',
            'Basic customer support',
          ],
          isPopular: false,
          sortOrder: 1,
          limits: {
            bookingsPerMonth: 3,
            healthRecordsStorageGB: 1,
          },
        },
        {
          name: 'Gold (Premium Patient)',
          displayName: 'Gold (Premium Patient)',
          tagline: 'Engineered for individuals wanting priority booking and medical archive locks.',
          targetUserType: 'patient',
          monthlyPrice: 199,
          annualPrice: 149,
          annualSavingsPercent: 25,
          features: [
            'Unlimited direct booking slots',
            'Priority queue skip (Zero waiting room time)',
            'Unlimited secure digital vault space',
            'Free integrated AI Symptom Scanner queries',
            'Zero commission platform charges',
            '24/7 Priority support hotline',
          ],
          isPopular: true,
          sortOrder: 2,
          limits: {
            bookingsPerMonth: -1,
            healthRecordsStorageGB: -1,
          },
        }
      ];

      await Plan.insertMany(defaultPlans);
      console.log('[SEEDER] Subscription packages loaded.');
    } else {
      console.log('[SEEDER] Subscription catalog validated.');
    }

    // 3. Verify and Seed General Platform Settings
    const settingsExists = await Settings.findOne();
    if (!settingsExists) {
      console.log('[SEEDER] Populating baseline financial models...');
      const defaultSettings = new Settings({
        platformName: 'ClinicBook Enterprise',
        contactEmail: 'support@clinicbook.com',
        commissionRate: 10, // 10% platform fee on paid digital bookings
        taxRate: 18, // 18% standard GST rate
        loyaltyConfig: {
          pointsPerBooking: 10,
          valuePerPoint: 0.1, // 1 point = 0.1 INR
        },
      });
      await defaultSettings.save();
      console.log('[SEEDER] Base platform settings seeded.');
    } else {
      console.log('[SEEDER] General settings verified.');
    }

    console.log('[SEEDER] Database validation diagnostics completed successfully.');
  } catch (error) {
    console.error('[SEEDER ERROR] Core seed verification faulted:', error.message);
  }
};

/**
 * Initiates the MongoDB connection and registers process hooks
 */
const connectDB = async () => {
  const mongoUri = config.mongoUri;

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing in config parameters.');
  }

  try {
    await mongoose.connect(mongoUri, MONGO_OPTIONS);
    console.log('[DB] MongoDB Atlas connection successfully established.');
    
    // Execute default seed verifications
    await seedDatabase();
  } catch (error) {
    console.error(`[DB ERROR] Connection failed: ${error.message}`);
    // Trigger reconnection queueing
    setTimeout(connectDB, 5000);
  }
};

// Handle lost connection state gracefully
mongoose.connection.on('disconnected', () => {
  console.warn('[DB WARNING] MongoDB disconnected. Attempting auto-reconnection in 5 seconds...');
  setTimeout(connectDB, 5000);
});

mongoose.connection.on('error', (err) => {
  console.error(`[DB ERROR] Mongo execution issue: ${err.message}`);
});

// Register graceful exit hooks for Mongoose connection buffers
process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('[DB] MongoDB connection safely closed via SIGINT process termination.');
    process.exit(0);
  } catch (err) {
    console.error('[DB ERROR] Error during graceful shutdown closure:', err.message);
    process.exit(1);
  }
});

process.on('SIGTERM', async () => {
  try {
    await mongoose.connection.close();
    console.log('[DB] MongoDB connection safely closed via SIGTERM process termination.');
    process.exit(0);
  } catch (err) {
    console.error('[DB ERROR] Error during graceful shutdown closure:', err.message);
    process.exit(1);
  }
});

export default connectDB;
export { connectDB };
