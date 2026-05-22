import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Briefcase, MapPin, Clock, ChevronDown, ChevronUp, Upload, X, Shield, Sparkles, Heart, Zap, FileText } from 'lucide-react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const CareersPage = () => {
  const [activeJobId, setActiveJobId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState('');
  
  // Application Form Fields
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formLinkedin, setFormLinkedin] = useState('');
  const [formCoverNote, setFormCoverNote] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const cultureValues = [
    {
      icon: <Sparkles className="h-6 w-6 text-teal-500" />,
      title: 'Obsessive Innovation',
      desc: 'We rebuild existing structures. We don\'t settle for "industry standard". We build instant systems that wow users.',
    },
    {
      icon: <Shield className="h-6 w-6 text-indigo-500" />,
      title: 'Security-First Architecture',
      desc: 'Patient records belong to patients. Period. We design zero-trust encrypted conduits complying with global guidelines.',
    },
    {
      icon: <Heart className="h-6 w-6 text-rose-500" />,
      title: 'Empathy in Operations',
      desc: 'Healthcare is emotional. We design simple, stress-free interfaces that prioritize calm access for both patients and doctors.',
    },
    {
      icon: <Zap className="h-6 w-6 text-amber-500" />,
      title: 'Radical Ownership',
      desc: 'We are self-directed. Every engineer, support executive, and product manager owns their endpoints from launch to metrics.',
    },
  ];

  const benefits = [
    { title: 'Comprehensive Health Cover', desc: 'Premium health and dental cover for you and your dependents.' },
    { title: 'Flexible Remote Work', desc: 'Work from anywhere in India with flexible core hours.' },
    { title: 'Annual Learning Budget', desc: '₹50,500 yearly budget for certifications, books, and courses.' },
    { title: 'Equity / Stock Options', desc: 'Generous early-employee ESOP options to share our growth.' },
    { title: 'Annual Retreat', desc: 'A fully-paid team bonding week in Goa or Himachal Pradesh.' },
    { title: 'Custom Gear Budget', desc: 'High-end MacBook Pro, premium monitors, and ergonomic setups.' },
    { title: 'Parental Leave', desc: '6 months maternity and 4 weeks paternity fully paid leave policies.' },
    { title: 'Home Office Stipend', desc: '₹20,000 allowance to build your perfect workspace environment.' },
  ];

  const openPositions = [
    {
      id: '1',
      title: 'Senior Full Stack Engineer (MERN)',
      team: 'Engineering Core',
      location: 'Hybrid (New Delhi)',
      type: 'Full-Time',
      desc: 'Join the core team to architect WebRTC tele-consult structures, Redis cache systems, and optimized WhatsApp webhook endpoints.',
      reqs: [
        '5+ years experience building highly concurrent NodeJS / Express backends.',
        'Expert understanding of MongoDB index aggregations, cluster structures, and Redis storage.',
        'Fluency in ReactJS, Tailwind styling systems, and modern state managers.',
        'Experience with WebRTC media flows or Socket.io configurations is a major plus.',
      ],
    },
    {
      id: '2',
      title: 'Product Designer (UX/UI)',
      team: 'Product Innovation',
      location: 'Remote (India)',
      type: 'Full-Time',
      desc: 'Create gorgeous, interactive healthcare dashboards for patients and advanced analytic charts for clinic owners.',
      reqs: [
        '3+ years design experience showing highly polished, premium visual systems in portfolios.',
        'Expert command of Figma design libraries, prototyping, and custom token variables.',
        'Deep empathy for diverse demographics (older patients, busy medical professionals).',
        'Basic familiarity with responsive CSS grids, CSS layouts, and animations.',
      ],
    },
    {
      id: '3',
      title: 'Growth Operations Specialist',
      team: 'Business Development',
      location: 'On-Site (NCR)',
      type: 'Full-Time',
      desc: 'Drive ClinicBook onboarding campaigns across Delhi NCR clinics, introducing owners to digital scheduling cash flows.',
      reqs: [
        'Proven track record in healthcare B2B SaaS sales or medical partner acquisitions.',
        'Stellar verbal and written communication in both English and Hindi.',
        'High organizational capability using modern pipeline CRM platforms.',
        'Passion for improving local clinical operations via technology integration.',
      ],
    },
  ];

  // React Dropzone configuration for PDF files
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      setUploadedFile(acceptedFiles[0]);
      toast.success(`Loaded file: ${acceptedFiles[0].name}`);
    },
  });

  const handleOpenApplyModal = (jobTitle) => {
    setSelectedJobTitle(jobTitle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Reset form state
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormLinkedin('');
    setFormCoverNote('');
    setUploadedFile(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formName || !formEmail || !formPhone) {
      toast.error('Please complete all required fields.');
      return;
    }
    if (!/^\d{10}$/.test(formPhone)) {
      toast.error('Phone number must be exactly 10 digits.');
      return;
    }
    if (!uploadedFile) {
      toast.error('Please upload your resume in PDF format.');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('name', formName.trim());
      formData.append('email', formEmail.toLowerCase().trim());
      formData.append('phone', formPhone.trim());
      formData.append('linkedinUrl', formLinkedin.trim());
      formData.append('positionTitle', selectedJobTitle);
      formData.append('coverNote', formCoverNote.trim());
      formData.append('resume', uploadedFile);

      const response = await axios.post(`${API_BASE_URL}/leads/career`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data?.success) {
        toast.success('Your application has been received! Our recruitment team will review and reply.');
        handleCloseModal();
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to submit application. Please verify your fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <WebsiteLayout>
      <div className="bg-white dark:bg-slate-900 transition-colors duration-300">
        
        {/* 1. Hero / Mission Section */}
        <section className="relative overflow-hidden py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50 inline-block">
              We Are Hiring
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none max-w-4xl mx-auto">
              Build the Future of <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
                Digital Healthcare
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              We are a remote-first group of engineers, medical directors, and systems builders creating friction-free clinical transactional tools in India. Join us in optimizing care channels.
            </p>
          </div>
        </section>

        {/* 2. Culture Values Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100 dark:border-slate-800 text-left">
          <div className="mb-16 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Life and Culture at ClinicBook
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              We value absolute transparency, autonomous endpoints, clean product delivery, and empathy over rigid bureaucracies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureValues.map((val) => (
              <div
                key={val.title}
                className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 text-left shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 inline-block">
                    {val.icon}
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {val.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed font-medium">
                    {val.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Benefits Grid */}
        <section className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 space-y-3 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Early Employee Perks & Benefits
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                We take stellar care of our team members. Health, workspace support, and annual retreats are fully locked.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((perk) => (
                <div
                  key={perk.title}
                  className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 shadow-sm space-y-2 hover:scale-[1.01] transition-transform"
                >
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                    {perk.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal font-medium">
                    {perk.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Open Positions Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="mb-16 space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50 inline-block">
              Immediate Openings
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Launch Your Healthcare Career
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Browse our currently active engineering, design, and operations roles. Click a card to expand requirements.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl">
            {openPositions.map((job) => {
              const isExpanded = activeJobId === job.id;
              return (
                <div
                  key={job.id}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow transition-all"
                >
                  
                  {/* Card Header (Expand toggle button) */}
                  <div
                    onClick={() => setActiveJobId(isExpanded ? null : job.id)}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                        {job.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-semibold">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5" />
                          {job.team}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {job.type}
                        </span>
                      </div>
                    </div>

                    <div className="self-end sm:self-center text-slate-400">
                      {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </div>
                  </div>

                  {/* Expanded Content Drawer */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-slate-150 dark:border-slate-900 bg-slate-100/30 dark:bg-slate-950/20"
                      >
                        <div className="p-6 space-y-6 text-xs sm:text-sm">
                          <div className="space-y-2">
                            <h5 className="font-bold text-slate-900 dark:text-white">Role Overview:</h5>
                            <p className="text-slate-500 leading-relaxed font-medium">{job.desc}</p>
                          </div>

                          <div className="space-y-2">
                            <h5 className="font-bold text-slate-900 dark:text-white">Key Requirements:</h5>
                            <ul className="list-disc pl-5 space-y-1.5 text-slate-500 font-medium leading-relaxed">
                              {job.reqs.map((req, index) => (
                                <li key={index}>{req}</li>
                              ))}
                            </ul>
                          </div>

                          <button
                            onClick={() => handleOpenApplyModal(job.title)}
                            className="px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-extrabold rounded-xl hover:scale-[1.01] active:scale-95 transition-all text-xs"
                          >
                            Apply Now
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>
        </section>

        {/* 5. APPLY MODAL DIALOG CONTAINER */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto text-left"
              >
                
                {/* Close Button */}
                <button
                  onClick={handleCloseModal}
                  className="absolute right-4 top-4 p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="h-4.5 w-4.5" />
                </button>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                      Apply for Position
                    </h3>
                    <p className="text-xs font-bold text-teal-600 dark:text-teal-400 mt-1">
                      Target Role: {selectedJobTitle}
                    </p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="Your Name"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mobile Phone</label>
                        <input
                          type="text"
                          required
                          maxLength={10}
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="10-digit mobile number"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">LinkedIn Profile URL</label>
                        <input
                          type="url"
                          value={formLinkedin}
                          onChange={(e) => setFormLinkedin(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="https://linkedin.com/in/username"
                        />
                      </div>
                    </div>

                    {/* Resume Drag and Drop PDF upload */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Resume PDF Document (Max 5MB)</label>
                      <div
                        {...getRootProps()}
                        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-colors ${
                          isDragActive
                            ? 'border-teal-500 bg-teal-50/10'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-teal-500'
                        }`}
                      >
                        <input {...getInputProps()} />
                        <Upload className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                        {uploadedFile ? (
                          <div className="flex items-center justify-center gap-1 text-xs text-teal-600 dark:text-teal-400 font-bold">
                            <FileText className="h-4 w-4" />
                            {uploadedFile.name}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-450 font-semibold leading-relaxed">
                            Drag and drop your PDF resume here, or <span className="text-teal-600 dark:text-teal-400 font-bold">browse</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Cover Note Area */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Brief Cover Note</label>
                        <span className="text-[9px] text-slate-400 font-bold">{formCoverNote.length}/500</span>
                      </div>
                      <textarea
                        rows={4}
                        maxLength={500}
                        value={formCoverNote}
                        onChange={(e) => setFormCoverNote(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500 leading-normal"
                        placeholder="Tell us briefly why you want to rebuild healthcare access in India..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 text-white font-extrabold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-all text-xs shadow disabled:opacity-50 mt-4"
                    >
                      {isSubmitting ? (
                        <span className="h-4.5 w-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        'Submit Job Application'
                      )}
                    </button>

                  </form>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </WebsiteLayout>
  );
};

export default CareersPage;
export { CareersPage };
