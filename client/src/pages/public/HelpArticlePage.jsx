import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, CheckCircle, ThumbsUp, ThumbsDown, Send, MessageSquare } from 'lucide-react';
import { HELP_CATEGORIES } from './helpContent';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const HelpArticlePage = () => {
  const { articleSlug } = useParams();
  const navigate = useNavigate();

  // Find article in static categories constants
  let foundArticle = null;
  let foundCategory = null;

  for (const cat of HELP_CATEGORIES) {
    const art = cat.articles.find((a) => a.slug === articleSlug);
    if (art) {
      foundArticle = art;
      foundCategory = cat;
      break;
    }
  }

  const [vote, setVote] = useState(null); // null | 'yes' | 'no'
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

  const handleVoteYes = () => {
    setVote('yes');
    toast.success('Thank you for your valuable feedback!');
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackEmail) {
      toast.error('Please input your email address so support can reach you.');
      return;
    }

    setIsSubmittingFeedback(true);
    // Simulating flagging email to support inbox
    setTimeout(() => {
      toast.success('Your feedback and support request has been flagged successfully!');
      setIsSubmittingFeedback(false);
      setVote('submitted_no');
    }, 800);
  };

  if (!foundArticle) {
    return (
      <WebsiteLayout>
        <div className="max-w-xl mx-auto py-24 text-center space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Article Not Found</h2>
          <p className="text-xs text-slate-500">The helper article you are seeking does not exist or has been archived.</p>
          <button
            onClick={() => navigate('/help')}
            className="px-6 py-2.5 bg-teal-600 text-white text-xs font-bold rounded-xl"
          >
            Back to Help Center
          </button>
        </div>
      </WebsiteLayout>
    );
  }

  return (
    <WebsiteLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left bg-white dark:bg-slate-900 transition-colors duration-300 min-h-[60vh]">
        
        {/* Back Link */}
        <button
          onClick={() => navigate('/help')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors mb-6 focus:outline-none"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Help Center
        </button>

        {/* Article Container */}
        <div className="space-y-8">
          
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-md border border-teal-200/50 dark:border-teal-900/50 inline-block">
              {foundCategory?.name}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {foundArticle.title}
            </h1>
          </div>

          {/* HTML Render body */}
          <div
            className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-350 text-sm sm:text-base leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: foundArticle.content }}
          />

          <hr className="border-slate-200/50 dark:border-slate-800 my-10" />

          {/* E. WAS THIS HELPFUL FEEDBACK PANEL */}
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 p-6 sm:p-8 rounded-3xl text-center space-y-4">
            
            {vote === null && (
              <>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Was this helper article helpful to you?
                </h4>
                <div className="flex justify-center items-center gap-3">
                  <button
                    onClick={handleVoteYes}
                    className="px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-teal-50 hover:border-teal-500 hover:text-teal-600 text-slate-600 dark:text-slate-350 text-xs font-extrabold rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    Yes, Helpful
                  </button>
                  <button
                    onClick={() => setVote('no')}
                    className="px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-rose-50 hover:border-rose-500 hover:text-rose-600 text-slate-600 dark:text-slate-350 text-xs font-extrabold rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <ThumbsDown className="h-3.5 w-3.5" />
                    No, Unhelpful
                  </button>
                </div>
              </>
            )}

            {vote === 'yes' && (
              <div className="py-4 space-y-2 flex flex-col items-center justify-center">
                <CheckCircle className="h-8 w-8 text-emerald-500" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Thank You For Your Feedback!
                </h4>
                <p className="text-xs text-slate-450">We constantly monitor feedback responses to improve self-help guides.</p>
              </div>
            )}

            {vote === 'no' && (
              <form onSubmit={handleFeedbackSubmit} className="max-w-md mx-auto space-y-4 text-left">
                <div className="space-y-1">
                  <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <MessageSquare className="h-4.5 w-4.5 text-rose-500" />
                    Flag Support Request
                  </h4>
                  <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                    We apologize that this did not solve your query. Type in your details and our support team will follow up via email immediately.
                  </p>
                </div>

                <div className="space-y-3">
                  <input
                    type="email"
                    required
                    value={feedbackEmail}
                    onChange={(e) => setFeedbackEmail(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                    placeholder="Enter your email address"
                  />
                  <textarea
                    rows={3}
                    value={feedbackNotes}
                    onChange={(e) => setFeedbackNotes(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500 leading-normal"
                    placeholder="Add brief details about the issue..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingFeedback}
                  className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-extrabold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-all text-xs"
                >
                  {isSubmittingFeedback ? (
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Submit Support Ticket
                      <Send className="h-3 w-3" />
                    </>
                  )}
                </button>
              </form>
            )}

            {vote === 'submitted_no' && (
              <div className="py-4 space-y-2 flex flex-col items-center justify-center">
                <CheckCircle className="h-8 w-8 text-emerald-500" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Ticket Dispatched!
                </h4>
                <p className="text-xs text-slate-450 leading-relaxed max-w-sm mx-auto">
                  Your details and unhelpful flag have been routed to **support@clinicbook.com**. A customer representative will reach out in 24 hours.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default HelpArticlePage;
export { HelpArticlePage };
