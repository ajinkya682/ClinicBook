export const HELP_CATEGORIES = [
  {
    slug: 'getting-started',
    name: 'Getting Started',
    iconName: 'Sparkles',
    count: 2,
    articles: [
      {
        slug: 'how-to-register-patient-profile',
        title: 'How to Register your Patient Profile',
        content: `
          <h3>Getting Started on ClinicBook</h3>
          <p>Registering on ClinicBook is completely passwordless. We use instant 10-digit mobile OTP verification to protect user login times.</p>
          <h4>Step-by-step Registration Guide:</h4>
          <ol>
            <li>Navigate to the top-right and click <strong>Login / Register</strong>.</li>
            <li>Input your 10-digit Indian mobile phone number (do not prefix with +91 or insert spaces).</li>
            <li>Click <strong>Send OTP</strong>.</li>
            <li>Within seconds, you will receive a 6-digit verification code via SMS.</li>
            <li>Type in the code and click <strong>Verify OTP</strong>.</li>
            <li>If this is your first login, complete your profile details (Name, Email, Gender, and Location) and save.</li>
          </ol>
          <p>Once registered, you are fully empowered to lock slots, upload health records, and earn ClinicCash!</p>
        `
      },
      {
        slug: 'setting-up-profile-preferences',
        title: 'Setting up Profile Preferences & Health Vaults',
        content: `
          <h3>Managing your Digital Health Footprint</h3>
          <p>ClinicBook allows you to configure your health settings and secure your personal clinical logs inside your secure medical vault.</p>
          <h4>Vault Configurations:</h4>
          <ul>
            <li><strong>Medical Vault</strong>: Under your dashboard settings, upload prescriptions, scan reports, or historic drug charts in PDF format (Max 5MB each).</li>
            <li><strong>Profile Edits</strong>: Update your permanent location coordinates to discover specialists located closest to your proximity map.</li>
            <li><strong>WhatsApp Sync</strong>: Toggle the alert preferences to receive slot reminders and prescriptions directly on WhatsApp.</li>
          </ul>
        `
      }
    ]
  },
  {
    slug: 'booking-appointments',
    name: 'Booking Appointments',
    iconName: 'BookOpen',
    count: 2,
    articles: [
      {
        slug: 'how-to-search-doctor-slots',
        title: 'How to Search & Lock Doctor Slots',
        content: `
          <h3>Finding the Right Care Instantly</h3>
          <p>ClinicBook displays real-time doctor availability calendars, bypassing traditional front-desk busy channels.</p>
          <h4>Locking your Consultation Slot:</h4>
          <ol>
            <li>Go to your Patient Dashboard.</li>
            <li>Use the search bar to search by <strong>Doctor Name, Specialty, or Clinic</strong>.</li>
            <li>You can also filter by available dates, session timings (Morning/Afternoon/Evening), or consult types (Physical Walk-in or HD Video consultation).</li>
            <li>Select your preferred date, click on any active highlighted time token, and click <strong>Confirm Booking</strong>.</li>
          </ol>
        `
      },
      {
        slug: 'whatsapp-instant-bookings',
        title: 'WhatsApp Automated Booking Guide',
        content: `
          <h3>No Internet? Book via WhatsApp</h3>
          <p>ClinicBook operates an intelligent automated WhatsApp booking bot to lock slots instantly without loading pages.</p>
          <h4>WhatsApp Step Guide:</h4>
          <ul>
            <li>Scan the QR code displayed on the <strong>How it Works</strong> section of the landing page, or save our support number: <strong>+91-99999-99999</strong>.</li>
            <li>Send "Hi" or "Book Appointment" to activate the session.</li>
            <li>The bot will reply asking you to choose a specialty or doctor.</li>
            <li>Lock your slot by replying with the corresponding numbers, and receive your digital confirmation slip on chat!</li>
          </ul>
        `
      }
    ]
  },
  {
    slug: 'payments-refunds',
    name: 'Payments & Refunds',
    iconName: 'DollarSign',
    count: 2,
    articles: [
      {
        slug: 'razorpay-secure-checkouts',
        title: 'Razorpay Secure Payment Checkouts',
        content: `
          <h3>Secure Financial Operations</h3>
          <p>We partner with Razorpay to offer top-tier 256-bit encrypted transactions. We accept UPI, Rupay, credit/debit cards, Netbanking, and popular digital wallets.</p>
          <h4>Transaction Notes:</h4>
          <ul>
            <li>Your card details are never stored on ClinicBook servers. All inputs are handled within Razorpay’s secure overlay frame.</li>
            <li>If you experience a transaction failure where funds were deducted but slot booking was not confirmed, the bank will auto-reconcile and refund the funds within 2 business days.</li>
          </ul>
        `
      },
      {
        slug: 'refund-timelines-cliniccash',
        title: 'Refund Timelines & ClinicCash Wallets',
        content: `
          <h3>Instant Refund Options</h3>
          <p>If you cancel an appointment at least 4 hours before the scheduled slot, you are fully entitled to a 100% refund.</p>
          <h4>Refund Methods:</h4>
          <ol>
            <li><strong>Instant ClinicCash Wallet Conversion</strong>: Convert your refund to ClinicCash tokens instantly. These can be used to book your next slot with zero gateway friction.</li>
            <li><strong>Original Payment Method</strong>: The refund will be dispatched to your original source card/UPI account, taking 5 to 7 business days depending on bank clearance channels.</li>
          </ol>
        `
      }
    ]
  },
  {
    slug: 'video-consultations',
    name: 'Video Consultations',
    iconName: 'Video',
    count: 1,
    articles: [
      {
        slug: 'testing-camera-microphone-webrtc',
        title: 'Testing Camera, Microphone & WebRTC Channels',
        content: `
          <h3>HD Video Consultations Setup</h3>
          <p>ClinicBook runs browser-native WebRTC pipelines, meaning you don't need to download Zoom or external apps. The call occurs straight inside your browser.</p>
          <h4>Success Checklists:</h4>
          <ul>
            <li><strong>Browser Permission</strong>: When the consultation room opens, click "Allow" on the pop-up requesting access to your camera and microphone.</li>
            <li><strong>Connectivity Check</strong>: Ensure your network is operating at a minimum of 2 Mbps speeds to enjoy crystal clear, uninterrupted video consult streams.</li>
            <li><strong>Fallback Channel</strong>: If a connection fails, click the "Request WhatsApp Call" fallback button to switch to mobile messaging channels immediately.</li>
          </ul>
        `
      }
    ]
  },
  {
    slug: 'technical-issues',
    name: 'Technical Issues',
    iconName: 'Tool',
    count: 1,
    articles: [
      {
        slug: 'what-to-do-if-otp-fails',
        title: 'What to do if OTP Fails to Arrive',
        content: `
          <h3>Resolving Verification Delays</h3>
          <p>We leverage Indian SMS aggregators to dispatch OTP authenticators. However, carrier issues or national DND registries can occasionally delay messages.</p>
          <h4>Troubleshooting Steps:</h4>
          <ol>
            <li>Check that you entered precisely 10 digits without blank spaces, dashes, or +91 prefixes.</li>
            <li>Ensure you are in a location with stable cellular network reception.</li>
            <li>Wait for the 60-second timer to count down on the login page, then click <strong>Resend OTP</strong> to trigger an alternative route.</li>
            <li>If failures persist, click the **Login via WhatsApp** fallback link to receive your code instantly inside your WhatsApp app.</li>
          </ol>
        `
      }
    ]
  },
  {
    slug: 'clinic-owners',
    name: 'Clinic Owner Questions',
    iconName: 'Activity',
    count: 1,
    articles: [
      {
        slug: 'registering-clinic-partner-editing-hours',
        title: 'Registering as a Clinic Partner & Editing Hours',
        content: `
          <h3>Expanding your Patient Volume</h3>
          <p>ClinicBook offers clinic owners high-fidelity analytics dashboard setups to monitor earnings, doctors, and scheduling pipelines.</p>
          <h4>Onboarding Checklist:</h4>
          <ul>
            <li><strong>Register</strong>: Navigate to the clinic portal, enter registration documents, and add your active doctors.</li>
            <li><strong>Consult Hours</strong>: Go to doctor profile panels to lock exact consultation days and slots (e.g., Mon/Wed/Fri, 10:00 AM - 01:00 PM).</li>
            <li><strong>E-Prescriptions</strong>: Access the digital dashboard to type in dosages and dispatch digital prescription PDFs to patients in single clicks.</li>
          </ul>
        `
      }
    ]
  }
];
