import { ModuleCard } from "@/components/ModuleCard";
import { modules } from "@/lib/modules";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-16 animate-slide-in-down">
        <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
          🇮🇳 Transparent Election Education
        </div>
        <h1 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent leading-tight">
          Understand How Elections Work
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Step-by-step, simple, and transparent. Learn the election process,
          timelines, and internal workings with our interactive system.
        </p>

        <div className="flex flex-wrap gap-4 justify-center pt-6">
          <Link href="/learn">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                🚀 Start Learning
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </Link>
          <Link href="/timeline">
            <button className="px-8 py-4 border-2 border-blue-500 text-blue-600 font-bold rounded-lg hover:bg-blue-50 hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              📅 View Timeline
            </button>
          </Link>
          <Link href="/assistant">
            <button className="px-8 py-4 border-2 border-green-500 text-green-600 font-bold rounded-lg hover:bg-green-50 hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              🤖 Ask Question
            </button>
          </Link>
        </div>
      </section>

      {/* Quick Insights */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 animate-slide-in-up">
        {[
          { icon: "🔒", title: "Secure Voting", desc: "Your vote is anonymous and protected by state-of-the-art security protocols." },
          { icon: "👁️", title: "Transparent Process", desc: "Every step is observable, from candidate nomination to result declaration." },
          { icon: "📜", title: "Verified System", desc: "A robust combination of electronic technology and physical paper trails." },
        ].map((item, idx) => (
          <div
            key={idx}
            className="card-hover p-8 glass-effect text-center shadow-xl hover:shadow-2xl border-white/50"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            <div className="text-6xl mb-6 inline-block transform hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="font-extrabold text-xl text-gray-900 mb-3">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8">
        {[
          { number: "6", label: "Learning Modules" },
          { number: "8", label: "Timeline Stages" },
          { number: "22", label: "Security Tests" },
          { number: "100%", label: "Transparency" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="text-center p-8 glass-effect shadow-md hover:shadow-lg transition-all border-blue-100/50 group"
          >
            <div className="text-4xl font-black text-blue-600 group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
            <p className="text-sm font-bold text-gray-500 mt-2 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Featured Modules */}
      <section className="space-y-8">
        <div>
          <h2 className="section-header">🎓 Explore Our Modules</h2>
          <p className="text-gray-600 mb-6">
            Choose any module to start learning about elections
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module, idx) => (
            <div key={module.id} className="animate-slide-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
              <ModuleCard module={module} />
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-12 px-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl border border-blue-200">
        <h2 className="section-header text-center">Why VoteFlow Learn?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { title: "Interactive Learning", desc: "Engage with expandable steps, visual flows, and system transparency" },
            { title: "No Bias, Pure Facts", desc: "Educational content focused on process, not politics" },
            { title: "Visual Timeline", desc: "Complete election lifecycle from announcement to results" },
            { title: "AI-Powered Q&A", desc: "Ask questions and get instant, factual answers" },
            { title: "Accessible Design", desc: "Works on all devices with keyboard navigation" },
            { title: "Always Updated", desc: "Content verified and maintained for accuracy" },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-green-600 rounded-3xl p-12 md:p-20 text-center text-white space-y-8 shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">Ready to Deep Dive?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto py-6 leading-relaxed">
            Start with a guided learning path tailored to your needs. Take control of your electoral knowledge today.
          </p>
          <Link href="/learn">
            <button className="px-12 py-5 bg-white text-blue-700 font-black rounded-xl hover:shadow-[0_20px_50px_rgba(255,255,255,0.3)] transform hover:-translate-y-1 transition-all duration-300 text-lg uppercase tracking-wider">
              Begin Your Journey →
            </button>
          </Link>
        </div>
      </section>

      {/* Footer Stats */}
      <section className="text-center text-sm text-gray-600 py-8 space-y-2">
        <p>✅ 22 Unit Tests • 🔒 Security Validated • ♿ WCAG AA Accessible</p>
        <p>🚀 Deployed on Vercel • 📱 Mobile Optimized • ⚡ Ultra Fast</p>
      </section>
    </div>
  );
}

