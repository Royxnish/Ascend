import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden text-white flex-col pt-24 pb-32 px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-white/5 blur-[180px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto text-center">
        
        <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight max-w-4xl mx-auto mb-8">

          <span className="text-white">
            Ascend
          </span>

          <span className="block text-gray-400 italic mt-2">
            The AI Productivity OS
          </span>

          <span className="block">
            For Students
          </span>

        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Ascend helps students manage academics, placements,
          study planning, and productivity through a unified,
          AI-assisted workflow system designed for consistency
          and high performance.
        </p>

        <div className="flex items-center justify-center gap-5">
          
          <Link
            href="/dashboard"
            className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
          >
            Launch Dashboard
          </Link>

          <Link
            href="/case-study"
            className="border border-white/10 px-8 py-4 rounded-2xl font-semibold hover:bg-white/5 transition"
          >
            View Case Study
          </Link>

        </div>

      </div>
      {/* Features Section */}
      <section className="w-full max-w-6xl mx-auto mt-40">

        <div className="text-center mb-20">

          <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Core Features
          </p>

          <h2 className="text-5xl font-bold leading-tight">
            Designed Around
            <span className="text-gray-400 italic"> Student Workflows</span>
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 hover:border-white/20 transition duration-300 hover:-translate-y-1">

            <div className="text-4xl mb-6">
              📚
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              AI Planning
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Personalized study workflows and scheduling
              powered by adaptive productivity planning.
            </p>

          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 hover:border-white/20 transition duration-300 hover:-translate-y-1">

            <div className="text-4xl mb-6">
              🎯
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              Placements
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Organize applications, interviews,
              assessments, and preparation timelines.
            </p>

          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 hover:border-white/20 transition duration-300 hover:-translate-y-1">

            <div className="text-4xl mb-6">
              🔥
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              Consistency
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Gamified streak systems and progress tracking
              designed to improve long-term habits.
            </p>

          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 hover:border-white/20 transition duration-300 hover:-translate-y-1">

            <div className="text-4xl mb-6">
              ⚡
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              Unified Dashboard
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Centralized academic and productivity management
              built specifically for students.
            </p>

          </div>

        </div>

      </section>
      {/* Product Preview Section */}
      <section className="w-full max-w-6xl mx-auto mt-40 space-y-40">

        {/* Dashboard */}
        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
              Dashboard
            </p>

            <h2 className="text-5xl font-bold leading-tight mb-6">
              A Centralized Student Workspace
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Ascend combines academics, placements, productivity,
              and consistency tracking into one unified dashboard
              designed specifically for student workflows.
            </p>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-5">
            <img
              src="/screenshots/dashboard.png"
              alt="Dashboard"
              className="rounded-2xl w-full shadow-2xl"
            />
          </div>

        </div>

        {/* Planner */}
        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div className="order-2 md:order-1 bg-zinc-900 border border-white/5 rounded-3xl p-5">
            <img
              src="/screenshots/planner.png"
              alt="Planner"
              className="rounded-2xl w-full shadow-2xl"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
              AI Planning
            </p>

            <h2 className="text-5xl font-bold leading-tight mb-6">
              Intelligent Study Planning
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Personalized study scheduling helps students reduce
              planning fatigue and maintain consistency through
              adaptive productivity workflows.
            </p>
          </div>

        </div>

        {/* Placements */}
        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
              Placement Tracking
            </p>

            <h2 className="text-5xl font-bold leading-tight mb-6">
              Organize Placement Preparation
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Track applications, interviews, assessments,
              and preparation timelines through a structured
              placement management workflow.
            </p>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-5">
            <img
              src="/screenshots/placements.png"
              alt="Placements"
              className="rounded-2xl w-full shadow-2xl"
            />
          </div>

        </div>

      </section>
      {/* Final CTA */}
      <section className="w-full max-w-5xl mx-auto mt-40 text-center">

        <div className="bg-zinc-900 border border-white/5 rounded-[40px] p-16">

          <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Built For Students
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
            Simplify Your
            <span className="text-gray-400 italic"> Academic Workflow</span>
          </h2>

          <p className="text-gray-400 text-xl leading-relaxed max-w-3xl mx-auto">
            Ascend brings together productivity, placements,
            planning, and consistency into one intelligent
            workflow system designed specifically for students.
          </p>

          <div className="flex items-center justify-center gap-5 mt-12 flex-wrap">

            <Link
              href="/dashboard"
              className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:-translate-y-1 transition-all duration-300"
            >
              Launch Dashboard
            </Link>

            <Link
              href="/case-study"
              className="border border-white/10 px-8 py-4 rounded-2xl font-semibold hover:bg-white/5 transition"
            >
              Read Case Study
            </Link>

          </div>

        </div>

      </section>
      <footer className="w-full max-w-6xl mx-auto mt-24 pt-10 border-t border-white/10 text-center text-gray-500">

        <p>
          Designed & Built by Nishika Roy
        </p>

        <p className="text-sm mt-3">
          Product Management • AI Productivity • Student Systems
        </p>

      </footer>

    </main>
  );
}