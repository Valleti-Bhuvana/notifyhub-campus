'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20">
          <Clock className="w-3.5 h-3.5" /> Campus Support & Queries
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Get in Touch</h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Have questions or want to publish an official department circular? Send us a message or reach out through campus administration.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 glow-card p-6 rounded-2xl space-y-6">
          <h2 className="font-bold text-lg text-white">Campus Administration</h2>
          <div className="space-y-4 text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">Email Address</p>
                <p className="text-slate-400">support@notifyhub-campus.edu</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">Helpline Phone</p>
                <p className="text-slate-400">+91 (040) 2400-0199</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-white">Office Location</p>
                <p className="text-slate-400">Administration Building, Ground Floor</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 glow-card p-8 rounded-2xl">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Message Delivered</h3>
              <p className="text-xs text-slate-400">Thank you! Your query has been routed to administration.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-slate-800 text-xs font-semibold text-slate-200 rounded-lg hover:bg-slate-700 transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-bold text-lg text-white mb-2">Send a Message</h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Student / Faculty Name"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email / ID Number</label>
                  <input
                    type="text"
                    required
                    placeholder="student@college.edu / ID"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Department</label>
                <select
                  required
                  defaultValue=""
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                >
                  <option value="" disabled>Select Department</option>
                  <option value="CSE">Computer Science & Engineering (CSE)</option>
                  <option value="AIML">Artificial Intelligence & Machine Learning (AIML)</option>
                  <option value="AIDS">Artificial Intelligence & Data Science (AIDS)</option>
                  <option value="DS">Data Science (DS)</option>
                  <option value="ECE">Electronics & Communication Engineering (ECE)</option>
                  <option value="EEE">Electrical & Electronics Engineering (EEE)</option>
                  <option value="MECH">Mechanical Engineering</option>
                  <option value="CIVIL">Civil Engineering</option>
                  <option value="TP">Training & Placement Cell</option>
                  <option value="ADMIN">Examination / Admin Cell</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Type your message here..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}