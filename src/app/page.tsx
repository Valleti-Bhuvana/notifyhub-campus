import Link from 'next/link';
import { ArrowRight, Bell, AlertTriangle, Calendar, Search, Shield, Sparkles } from 'lucide-react';

export default function HomePage() {
  const stats = [
    { label: 'Total Notices', value: '24+' },
    { label: 'Upcoming Events', value: '08' },
    { label: 'Urgent Alerts', value: '03' },
    { label: 'Departments', value: '12+' },
  ];

  const features = [
    {
      icon: Bell,
      title: 'Instant Announcements',
      desc: 'Get every college notice the moment it is posted — no delays, no missed updates.',
    },
    {
      icon: AlertTriangle,
      title: 'Urgent Alert System',
      desc: 'Exam deadlines, fee reminders, and placement drives highlighted with priority alerts.',
    },
    {
      icon: Calendar,
      title: 'Live Event Tracker',
      desc: 'All upcoming events with clear schedules so you never miss a registration.',
    },
    {
      icon: Search,
      title: 'Smart Search & Filter',
      desc: 'Find any notice instantly — filter by department, category, or date in seconds.',
    },
    {
      icon: Shield,
      title: 'Verified Postings',
      desc: 'Official circulars published directly by Deans, HODs, Faculty, and Placement Cell.',
    },
    {
      icon: Sparkles,
      title: 'Real-Time Updates',
      desc: 'No need to reload or check WhatsApp groups — the platform stays updated live.',
    },
  ];

  return (
    <div className="space-y-16 py-6 px-6 max-w-7xl mx-auto">
      {/* Continuous Live Scroll Marquee */}
      <div className="glow-card rounded-2xl p-3.5 flex items-center gap-4 overflow-hidden border border-indigo-500/20">
        <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-bold uppercase tracking-wider shrink-0 z-10">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          Live Ticker
        </div>
        
        <div className="overflow-hidden whitespace-nowrap w-full">
          <div className="inline-block animate-marquee text-xs text-slate-300 space-x-12">
            <span>📢 <strong>Placement Cell:</strong> Infosys Campus Drive registrations closing today at 5:00 PM IST.</span>
            <span>🚨 <strong>Exam Branch:</strong> B.Tech Mid-1 timetable released for CSE, AIML, AIDS & ECE.</span>
            <span>🏆 <strong>Sports Club:</strong> Annual Sports Meet registrations open until Friday.</span>
            <span>📢 <strong>Placement Cell:</strong> Infosys Campus Drive registrations closing today at 5:00 PM IST.</span>
            <span>🚨 <strong>Exam Branch:</strong> B.Tech Mid-1 timetable released for CSE, AIML, AIDS & ECE.</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          Campus Notice Board — Live
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
          Never Miss a <br />
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
            Campus Update
          </span> Again
        </h1>

        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          One smart platform for all college announcements, events, and urgent alerts. Say goodbye to WhatsApp chaos and physical notice boards.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition shadow-lg shadow-indigo-600/30 flex items-center gap-2"
          >
            <span>View Announcements</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-xs transition"
          >
            Explore Events
          </Link>
        </div>
      </section>

      {/* By The Numbers Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">BY THE NUMBERS</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Real impact, every day</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="glow-card p-6 rounded-2xl text-center space-y-1">
              <div className="text-3xl font-black text-indigo-400">{stat.value}</div>
              <div className="text-xs font-medium text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">WHY NOTIFYHUB</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Everything your campus needs</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <div key={idx} className="glow-card p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}