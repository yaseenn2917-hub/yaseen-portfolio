import React, { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, Copy, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Contact({ theme }) {
  const { profile } = PORTFOLIO_DATA;
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className={`p-8 sm:p-10 rounded-3xl ${theme.cardBg}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className={`text-xs font-mono uppercase tracking-wider ${theme.accentText}`}>
              Get In Touch
            </div>
            <h2 className={`text-3xl sm:text-4xl font-bold ${theme.headingFont}`}>
              Let’s Build Full-Stack Systems Together
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${theme.mutedText}`}>
              Available for MERN stack development, custom PHP/MySQL business platforms, n8n workflow automation, and academic HCI/AI research collaborations.
            </p>

            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-center gap-3">
                <Mail className={`w-5 h-5 ${theme.accentText}`} />
                <span>{profile.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${theme.secondaryBtn}`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className={`w-5 h-5 ${theme.accentText}`} />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-500/10 border border-slate-500/30 text-sm focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-xl bg-slate-500/10 border border-slate-500/30 text-sm focus:outline-none"
                />
              </div>
              <textarea
                rows="4"
                required
                placeholder="Tell me about your web/mobile project, n8n automation, or research collaboration..."
                className="w-full px-4 py-3 rounded-xl bg-slate-500/10 border border-slate-500/30 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className={`w-full py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer ${theme.accentBg}`}
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message Prepared Successfully!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message to Muhammad Yaseen</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
