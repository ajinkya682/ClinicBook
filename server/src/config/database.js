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
        fullName: 'ClinicBook Super Admin',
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
          code: 'starter',
          type: 'clinic',
          price: 1999,
          billingPeriod: 'monthly',
          features: [
            'Basic Scheduling', 
            'Single Operator Login', 
            '100 Patient Charts', 
            'SMS Booking Alerts'
          ],
          isActive: true,
        },
        {
          name: 'Growth Plan',
          code: 'growth',
          type: 'clinic',
          price: 4999,
          billingPeriod: 'monthly',
          features: [
            'Advanced Multi-User Queue Manager', 
            'Three Practitioner Profiles', 
            '1000 Patient Charts', 
            'WhatsApp OTP & Reminders',
            'Cloud Telehealth Consultations (100 mins/mo)',
            'Standard Financial Analytics'
          ],
          isActive: true,
        },
        {
          name: 'Pro Platform Enterprise',
          code: 'pro',
          type: 'clinic',
          price: 9999,
          billingPeriod: 'monthly',
          features: [
            'Unlimited Providers & Support Logins', 
            'Unbounded Patient Records & Charts', 
            'Full White-Label Customization', 
            'Claude 3.5 Sonnet Medical Intelligence Copilot', 
            'Unlimited Telehealth Rooms (Daily.co)', 
            'Dedicated Database Instances & API Gateways',
            'Real-Time Multichannel Alerts (SMS, WhatsApp, Email, Push)'
          ],
          isActive: true,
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
