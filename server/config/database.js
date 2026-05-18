const mongoose = require('mongoose');
const ClinicOwner = require('../models/ClinicOwner');
const Plan = require('../models/Plan');
const Settings = require('../models/Settings');

/**
 * Seed the database with core systems configurations
 */
async function seedDatabase() {
  try {
    console.log('[SEED] Running database seeding checks...');

    // 1. Seed Super Admin User
    const adminEmail = process.env.ADMIN_SETUP_EMAIL || 'admin@clinicbook.com';
    const adminPassword = process.env.ADMIN_SETUP_PASSWORD || 'AdminClinicBookSecure2026!';

    const adminExists = await ClinicOwner.findOne({ role: 'super_admin', email: adminEmail });
    if (!adminExists) {
      console.log(`[SEED] Super Admin email '${adminEmail}' not found. Seeding new Super Admin account...`);
      
      const newAdmin = new ClinicOwner({
        name: 'Platform Super Admin',
        email: adminEmail,
        phone: '+919999999999',
        password: adminPassword, // Password will be hashed by Mongoose pre-save hook
        role: 'super_admin',
        isApprovedByAdmin: true,
        isEmailVerified: true,
      });
      
      await newAdmin.save();
      console.log('[SEED] Super Admin user successfully seeded.');
    } else {
      console.log('[SEED] Super Admin account already exists. Skipping...');
    }

    // 2. Seed Default Plans
    const plansCount = await Plan.countDocuments();
    if (plansCount === 0) {
      console.log('[SEED] Plans collection is empty. Seeding default clinic and patient plans...');
      
      const defaultPlans = [
        // Clinic Subscription Plans
        {
          name: 'Clinic Starter',
          slug: 'clinic-starter',
          type: 'clinic',
          price: 1999, // INR per month
          features: [
            'Up to 3 Doctors',
            'Basic Scheduling Engine',
            'Standard Appointment Booking',
            'SMS Queue Reminders',
            'Standard Billing & Invoicing',
          ],
        },
        {
          name: 'Clinic Growth',
          slug: 'clinic-growth',
          type: 'clinic',
          price: 4999, // INR per month
          features: [
            'Up to 10 Doctors',
            'Advanced Multi-Step Slot Generator',
            'SMS & WhatsApp Notifications',
            'Daily.co Telehealth Integration (100 mins/mo)',
            'Advanced Queue Analytics',
            '24/7 Priority Support',
          ],
        },
        {
          name: 'Clinic Professional',
          slug: 'clinic-professional',
          type: 'clinic',
          price: 9999, // INR per month
          features: [
            'Unlimited Doctors',
            'Whitelabel Clinic Domains & Branding',
            'Daily.co Unlimited Video Calls',
            'Claude 3 Sonnet AI Clinic Analytics Dashboard',
            'Razorpay Direct Transfers',
            'Digital Health Records Locker',
            'Dedicated Account Manager',
          ],
        },
        // Patient Loyalty / Membership Plans
        {
          name: 'Patient Care Basic',
          slug: 'patient-care-basic',
          type: 'patient',
          price: 0,
          features: [
            'Frictionless Phone-OTP Login',
            'Local Clinic Search & Directions',
            'Digital Prescription Storage',
            'Standard Booking Rules',
          ],
        },
        {
          name: 'Patient Plus Care',
          slug: 'patient-plus-care',
          type: 'patient',
          price: 299, // INR per month
          features: [
            'Zero Platform Booking Fees',
            '10% Discount on Partner Clinic Consultations',
            'Daily.co Video Consultations Support',
            'Claude 3 Sonnet Health Assistant (50 queries/mo)',
            'Express Checked-in Clinic Priority Queue',
            'Family Member Care Add-on (Up to 3 members)',
          ],
        },
        {
          name: 'Patient Platinum VIP',
          slug: 'patient-platinum-vip',
          type: 'patient',
          price: 999, // INR per month
          features: [
            'Zero Platform Booking Fees',
            '20% Discount on Partner Clinic Consultations',
            'Unlimited Instant Video Consultations',
            'Claude 3 Sonnet Health Assistant (Unlimited)',
            'Priority Emergency Clinic Queue Entry',
            'Family Member Care Add-on (Up to 6 members)',
            'Comprehensive Digital Health Locker with Claude Prescription Explainer',
          ],
        },
      ];

      await Plan.insertMany(defaultPlans);
      console.log('[SEED] Clinic and Patient plans successfully seeded.');
    } else {
      console.log('[SEED] Plans database already seeded. Skipping...');
    }

    // 3. Seed Default System Settings
    const settingsCount = await Settings.countDocuments();
    if (settingsCount === 0) {
      console.log('[SEED] Platform Settings not found. Seeding default Settings...');
      
      const defaultSettings = new Settings({
        platformName: 'ClinicBook',
        supportEmail: 'support@clinicbook.com',
        supportPhone: '+919999999999',
        defaultCommissionRate: 10, // 10% Platform fee per transaction
        taxRate: 18, // 18% standard GST
        otpExpiryMinutes: 5,
        smsEnabled: true,
        whatsappEnabled: true,
        emailEnabled: true,
        maintenanceMode: false,
      });

      await defaultSettings.save();
      console.log('[SEED] Platform Settings successfully seeded.');
    } else {
      console.log('[SEED] Platform Settings already exists. Skipping...');
    }

    console.log('[SEED] All database seeding operations successfully concluded.');
  } catch (error) {
    console.error('[SEED ERROR] Critical failure during database seeding:', error);
  }
}

/**
 * Configure database connections and lifecycle event handlers
 */
async function connectDB() {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/clinicbook';
  
  // Set up connection event listeners
  mongoose.connection.on('connected', () => {
    console.log(`[DB] Successful connection to database: ${mongoURI}`);
  });

  mongoose.connection.on('error', (err) => {
    console.error(`[DB ERROR] Connection fault occurred: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[DB WARNING] Database disconnected. Attempting reconnection in 5 seconds...');
    setTimeout(async () => {
      try {
        await mongoose.connect(mongoURI);
      } catch (err) {
        console.error('[DB RECONNECT ERROR] Reconnection attempt failed:', err.message);
      }
    }, 5000);
  });

  // Graceful shutdown listeners for SIGINT and SIGTERM
  const handleGracefulShutdown = async (signal) => {
    console.log(`[DB] Recieved termination signal ${signal}. Shutting down Mongoose connection gracefully...`);
    try {
      await mongoose.connection.close();
      console.log('[DB] Mongoose connection closed successfully. Exiting process.');
      process.exit(0);
    } catch (err) {
      console.error('[DB ERROR] Error closing Mongoose connection:', err.message);
      process.exit(1);
    }
  };

  process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));

  // Connect to the DB
  try {
    await mongoose.connect(mongoURI);
    // Run Database Seeding
    await seedDatabase();
  } catch (err) {
    console.error('[DB ERROR] Initial connection attempt failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
