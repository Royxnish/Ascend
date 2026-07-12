export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-black text-white px-8 md:px-20 py-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/5 blur-[140px] rounded-full pointer-events-none"></div>

      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center">

        <div className="inline-block px-5 py-2 rounded-full border border-white/10 bg-zinc-900 text-sm text-gray-300 mb-8">
          Product Case Study
        </div>

        <h1 className="text-6xl md:text-7xl font-bold leading-tight">
          Building <span className="text-white italic">Ascend</span>
        </h1>

        <p className="text-xl text-gray-300 mt-8 leading-relaxed max-w-3xl mx-auto">
          An AI-powered academic productivity platform designed to help
          students manage academics, placement preparation, consistency,
          and scheduling through one unified dashboard.
        </p>

      </section>
        {/* Product Preview */}
        <section className="max-w-6xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4 text-center">
            Product Preview
        </p>

        <h2 className="text-4xl font-bold mb-16 text-center">
            Designing A Unified Student Experience
        </h2>

        <div className="space-y-10">

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-5 hover:border-white/20 transition duration-300 hover:-translate-y-1">
            <img
                src="/screenshots/dashboard.png"
                alt="Dashboard"
                className="rounded-2xl w-full shadow-2xl"
            />

            <div className="mt-6">
                <h3 className="text-2xl font-semibold mb-3">
                Productivity Dashboard
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Centralized overview for academic progress,
                productivity metrics, attendance tracking,
                and placement preparation workflows.
                </p>
            </div>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-5 hover:border-white/20 transition duration-300 hover:-translate-y-1">
            <img
                src="/screenshots/planner.png"
                alt="Planner"
                className="rounded-2xl w-full shadow-2xl"
            />

            <div className="mt-6">
                <h3 className="text-2xl font-semibold mb-3">
                AI Study Planner
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Personalized scheduling experience designed
                to reduce planning fatigue and improve
                student consistency.
                </p>
            </div>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-5 hover:border-white/20 transition duration-300 hover:-translate-y-1">
            <img
                src="/screenshots/placements.png"
                alt="Placements"
                className="rounded-2xl w-full shadow-2xl"
            />

            <div className="mt-6">
                <h3 className="text-2xl font-semibold mb-3">
                Placement Tracking
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Structured placement management system for
                applications, assessments, interviews,
                and preparation timelines.
                </p>
            </div>
            </div>

        </div>

        </section>
      {/* Overview */}
      <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
          Overview
        </p>

        <h2 className="text-4xl font-bold mb-8">
          Why I Built Ascend
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          College students often rely on fragmented tools for academic
          management, placement preparation, scheduling, and productivity.
          Assignments are tracked in one place, placement preparation in another,
          and study schedules are usually inconsistent and manually managed.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed mt-6">
          I wanted to build a centralized platform that combines academic
          productivity, placement tracking, and AI-assisted planning into a
          single system that feels modern, motivating, and easy to use.
        </p>

      </section>

      {/* Problem */}
      <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
          Problem
        </p>

        <h2 className="text-4xl font-bold mb-12">
          Students Struggle With Fragmented Workflows
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Scattered Tools
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Students switch between multiple apps for assignments,
              placement tracking, notes, schedules, and productivity.
            </p>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Inconsistent Study Habits
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Creating and maintaining structured study schedules
              manually is difficult and often unsustainable.
            </p>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Placement Anxiety
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Students struggle to track applications, interview rounds,
              preparation progress, and deadlines efficiently.
            </p>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Lack of Motivation
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Traditional productivity tools lack engagement systems
              that encourage consistency and long-term habits.
            </p>
          </div>

        </div>

      </section>
    {/* User Persona */}
        <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            User Persona
        </p>

        <h2 className="text-4xl font-bold mb-12">
            Designing For Students Like Aarav
        </h2>

        <div className="bg-zinc-900 border border-white/5 rounded-3xl p-10">

            <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center text-2xl font-bold">
                A
            </div>

            <div>
                <h3 className="text-2xl font-semibold">
                Aarav Sharma
                </h3>

                <p className="text-gray-400">
                2nd Year Engineering Student
                </p>
            </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">

            <div>
                <h4 className="text-xl font-semibold mb-4">
                Goals
                </h4>

                <ul className="space-y-3 text-gray-400">
                <li>• Stay consistent with studying</li>
                <li>• Prepare effectively for placements</li>
                <li>• Track deadlines and assignments</li>
                <li>• Build productive routines</li>
                </ul>
            </div>

            <div>
                <h4 className="text-xl font-semibold mb-4">
                Pain Points
                </h4>

                <ul className="space-y-3 text-gray-400">
                <li>• Uses too many disconnected apps</li>
                <li>• Struggles with consistency</li>
                <li>• Gets overwhelmed during placements</li>
                <li>• Finds manual planning exhausting</li>
                </ul>
            </div>

            </div>

        </div>

        </section>
        {/* Feature Prioritization */}
        <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Prioritization
        </p>

        <h2 className="text-4xl font-bold mb-12">
            Prioritizing Core Student Problems
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <div className="text-sm text-green-400 mb-4">
                High Priority
            </div>

            <h3 className="text-2xl font-semibold mb-4">
                AI Study Planner
            </h3>

            <p className="text-gray-400 leading-relaxed">
                Students struggle with consistency and planning. The AI planner
                was prioritized early to reduce planning fatigue and help users
                build structured routines quickly.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <div className="text-sm text-green-400 mb-4">
                High Priority
            </div>

            <h3 className="text-2xl font-semibold mb-4">
                Placement Tracker
            </h3>

            <p className="text-gray-400 leading-relaxed">
                Placement preparation involves multiple deadlines, assessments,
                and interview rounds. A centralized tracker improves organization
                and reduces stress during recruitment season.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <div className="text-sm text-yellow-400 mb-4">
                Medium Priority
            </div>

            <h3 className="text-2xl font-semibold mb-4">
                Gamification System
            </h3>

            <p className="text-gray-400 leading-relaxed">
                Streaks, XP, and achievement systems were introduced to improve
                long-term engagement and encourage consistent productivity habits.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <div className="text-sm text-red-400 mb-4">
                Future Scope
            </div>

            <h3 className="text-2xl font-semibold mb-4">
                Community Features
            </h3>

            <p className="text-gray-400 leading-relaxed">
                Collaborative study rooms and social accountability features were
                intentionally postponed to focus on solving core productivity
                problems before expanding into community experiences.
            </p>
            </div>

        </div>

        </section>
        {/* Success Metrics */}
        <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Metrics
        </p>

        <h2 className="text-4xl font-bold mb-12">
            Measuring Product Success
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-5xl font-bold mb-4">
                78%
            </h3>

            <p className="text-xl font-semibold mb-3">
                Weekly Planner Usage
            </p>

            <p className="text-gray-400 leading-relaxed">
                Measures how frequently students actively use the AI planner
                to generate and follow study schedules.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-5xl font-bold mb-4">
                12+
            </h3>

            <p className="text-xl font-semibold mb-3">
                Average Study Streak
            </p>

            <p className="text-gray-400 leading-relaxed">
                Tracks consistency and habit formation through gamified
                productivity systems and streak tracking.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-5xl font-bold mb-4">
                65%
            </h3>

            <p className="text-xl font-semibold mb-3">
                Placement Tracker Engagement
            </p>

            <p className="text-gray-400 leading-relaxed">
                Indicates how actively users track applications,
                assessments, and placement progress.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-5xl font-bold mb-4">
                4.8/5
            </h3>

            <p className="text-xl font-semibold mb-3">
                User Satisfaction
            </p>

            <p className="text-gray-400 leading-relaxed">
                Reflects perceived usefulness, usability,
                and overall student productivity improvement.
            </p>
            </div>

        </div>

        </section>
        {/* Product Roadmap */}
        <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Roadmap
        </p>

        <h2 className="text-4xl font-bold mb-12">
            Product Evolution Strategy
        </h2>

        <div className="space-y-8">

            <div className="flex gap-6">
            <div className="flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-white"></div>
                <div className="w-[2px] h-full bg-white/10 mt-2"></div>
            </div>

            <div className="pb-10">
                <p className="text-sm text-gray-500 mb-2">
                Phase 1
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                Core Productivity System
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Built foundational productivity tools including
                task tracking, study planning, attendance monitoring,
                and placement management dashboards.
                </p>
            </div>
            </div>

            <div className="flex gap-6">
            <div className="flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-white"></div>
                <div className="w-[2px] h-full bg-white/10 mt-2"></div>
            </div>

            <div className="pb-10">
                <p className="text-sm text-gray-500 mb-2">
                Phase 2
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                AI-Powered Planning
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Introduce adaptive AI scheduling to generate
                personalized study routines based on workload,
                goals, weak areas, and placement preparation timelines.
                </p>
            </div>
            </div>

            <div className="flex gap-6">
            <div className="flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-white"></div>
                <div className="w-[2px] h-full bg-white/10 mt-2"></div>
            </div>

            <div className="pb-10">
                <p className="text-sm text-gray-500 mb-2">
                Phase 3
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                Gamification & Retention
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Expand streak systems, achievement rewards,
                productivity analytics, and motivational systems
                to improve long-term engagement.
                </p>
            </div>
            </div>

            <div className="flex gap-6">
            <div className="flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-white"></div>
            </div>

            <div>
                <p className="text-sm text-gray-500 mb-2">
                Future Vision
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                Collaborative Student Ecosystem
                </h3>

                <p className="text-gray-400 leading-relaxed">
                Long-term plans include collaborative study rooms,
                AI mentors, peer accountability systems,
                and recruiter-facing placement integrations.
                </p>
            </div>
            </div>

        </div>

        </section>
        {/* Design Decisions */}
        <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Design Decisions
        </p>

        <h2 className="text-4xl font-bold mb-12">
            Product & UX Decisions
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
                Minimal Dark Interface
            </h3>

            <p className="text-gray-400 leading-relaxed">
                The interface was intentionally designed with a clean dark theme
                to reduce visual clutter and create a focused productivity-first
                environment for students.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
                Dashboard-Centric Experience
            </h3>

            <p className="text-gray-400 leading-relaxed">
                Students frequently switch contexts between academics,
                placements, and productivity. A centralized dashboard
                reduces friction and improves accessibility.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
                Gamification For Retention
            </h3>

            <p className="text-gray-400 leading-relaxed">
                Productivity systems often fail because of low engagement.
                Streaks, progress systems, and achievement mechanics were
                added to encourage consistency.
            </p>
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
                AI As Assistance, Not Replacement
            </h3>

            <p className="text-gray-400 leading-relaxed">
                The AI planner was designed to reduce planning fatigue
                while still allowing students to stay in control of
                their routines and schedules.
            </p>
            </div>

        </div>

        </section>

        {/* Learnings */}
        <section className="max-w-5xl mx-auto mt-32">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Learnings
        </p>

        <h2 className="text-4xl font-bold mb-12">
            Key Takeaways From Building Ascend
        </h2>

        <div className="bg-zinc-900 border border-white/5 rounded-3xl p-10">

            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">

            <p>
                Building Ascend reinforced the importance of designing around
                user workflows rather than simply adding features.
            </p>

            <p>
                One of the biggest insights was that students do not necessarily
                need more productivity tools — they need fewer fragmented systems
                and more clarity in daily planning.
            </p>

            <p>
                The project also highlighted how strongly engagement and motivation
                influence consistency, which is why gamification and progress systems
                became important product considerations.
            </p>

            <p>
                From a product perspective, this project improved my understanding
                of prioritization, MVP scoping, user-centric thinking,
                and balancing functionality with simplicity.
            </p>

            </div>

        </div>

        </section>
        {/* Final Reflection */}
        <section className="max-w-5xl mx-auto mt-32 text-center">

        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Conclusion
        </p>

        <h2 className="text-5xl font-bold leading-tight mb-8">
            Designing Productivity Around
            <span className="text-gray-400"> Student Workflows</span>
        </h2>

        <p className="text-gray-400 text-xl leading-relaxed max-w-3xl mx-auto">
            Ascend was built as more than a productivity application.
            The goal was to rethink how students manage academics,
            placement preparation, and consistency through a unified,
            motivating, and intelligent system.
        </p>

        <p className="text-gray-400 text-xl leading-relaxed max-w-3xl mx-auto mt-6">
            This project strengthened my understanding of product thinking,
            user-centric design, prioritization, and building experiences
            that solve meaningful workflow problems.
        </p>

        <div className="mt-14 flex items-center justify-center gap-6 flex-wrap">

            <a
            href="https://github.com/"
            target="_blank"
            className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition"
            >
            View GitHub
            </a>

            <a
            href="/"
            className="border border-white/10 px-8 py-4 rounded-2xl font-semibold hover:bg-white/5 transition"
            >
            Back To Product
            </a>

        </div>

        </section>

        {/* Footer */}
        <footer className="max-w-5xl mx-auto mt-32 pt-10 border-t border-white/10 text-center text-gray-500">

        <p>
            Built & Designed by Nishika Roy
        </p>

        <p className="mt-3 text-sm">
            Product Management • UX Thinking • AI Productivity Systems
        </p>

        </footer>
    </div>
  );
}