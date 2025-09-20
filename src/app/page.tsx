 "use client";
import { useState } from "react";

export default function HomePage() {
  const [theme, setTheme] = useState<"red" | "green">("red");

  const toggleTheme = () => {
    setTheme(theme === "red" ? "green" : "red");
  };

  return (
    <main
      className={`min-h-screen flex flex-col items-center transition-colors duration-500 ${
        theme === "red" ? "bg-red-900 text-white" : "bg-green-900 text-white"
      }`}
    >
      {/* Header */}
      <header className="w-full py-6 text-center shadow-md animate-fade-in">
        <h1 className="text-5xl font-bold mb-2">
          Welcome to Shoaib Hassan’s Project
        </h1>
        <p className="text-lg opacity-90">
          Specialist in Artificial Intelligence & Frontend Development
        </p>
      </header>

      {/* Theme Switch */}
      <div className="mt-8 animate-fade-in-up">
        <button
          onClick={toggleTheme}
          className={`px-6 py-3 rounded-lg font-semibold shadow-lg transition-transform duration-300 hover:scale-110 ${
            theme === "red"
              ? "bg-green-500 hover:bg-green-600 text-black"
              : "bg-red-500 hover:bg-red-600 text-black"
          }`}
        >
          Switch to {theme === "red" ? "Green" : "Red"} Theme
        </button>
      </div>

      {/* Info Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 w-10/12 max-w-5xl">
        <Card theme={theme} title="About Project">
          This homepage demonstrates two theme support with a clean professional
          layout. It is responsive, lightweight and built without extra
          packages.
        </Card>

        <Card theme={theme} title="Features">
          <ul className="list-disc list-inside space-y-1">
            <li>Next.js 15 with App Router</li>
            <li>Red & Green themes</li>
            <li>No external dependencies</li>
            <li>Fully responsive design</li>
          </ul>
        </Card>

        <Card theme={theme} title="Developer">
          Developed by <strong>Shoaib Hassan</strong>, passionate about AI,
          Next.js and modern frontend design.
        </Card>

        <Card theme={theme} title="Contact">
          For collaborations, reach out at:
          <br />
          <a
            href="mailto:shoaib@example.com"
            className="underline hover:opacity-80"
          >
            shoaib@example.com
          </a>
        </Card>
      </section>

      {/* Services */}
      <section className="mt-16 w-10/12 max-w-5xl animate-fade-in-up">
        <h2 className="text-3xl font-semibold mb-6 text-center">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Web Development", "AI Integration", "UI/UX Design"].map(
            (service, i) => (
              <Card key={i} theme={theme} title={service}>
                High quality {service.toLowerCase()} services with modern tools
                and techniques.
              </Card>
            )
          )}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-16 w-10/12 max-w-5xl animate-fade-in-up">
        <h2 className="text-3xl font-semibold mb-6 text-center">Skills</h2>
        <div className="flex flex-wrap gap-4 justify-center">
          {[
            "Next.js",
            "React",
            "Tailwind",
            "AI/ML",
            "JavaScript",
            "TypeScript",
          ].map((skill, i) => (
            <span
              key={i}
              className={`px-4 py-2 rounded-full shadow-md transition-transform duration-300 hover:scale-110 hover:animate-bounce ${
                theme === "red" ? "bg-red-700" : "bg-green-700"
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-16 w-10/12 max-w-5xl animate-fade-in-up">
        <h2 className="text-3xl font-semibold mb-6 text-center">
          Testimonials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              name: "Ali Khan",
              text: "Shoaib’s work is outstanding. Highly recommend for AI projects.",
            },
            {
              name: "Sara Ahmed",
              text: "Creative frontend solutions with professional quality.",
            },
          ].map((t, i) => (
            <Card key={i} theme={theme} title={t.name}>
              {t.text}
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mt-16 w-10/12 max-w-5xl animate-fade-in-up">
        <h2 className="text-3xl font-semibold mb-6 text-center">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`h-32 rounded-lg shadow-lg flex items-center justify-center transform transition-transform duration-300 hover:scale-110 ${
                theme === "red" ? "bg-red-700" : "bg-green-700"
              }`}
            >
              <span className="opacity-80">Image {i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 py-6 text-sm opacity-80 animate-fade-in">
        © {new Date().getFullYear()} Shoaib Hassan. All rights reserved.
      </footer>
    </main>
  );
}

/* Reusable Card Component with fade-in animation */
function Card({
  theme,
  title,
  children,
}: {
  theme: "red" | "green";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-6 rounded-xl shadow-xl transition-transform duration-300 hover:scale-105 animate-fade-in-up ${
        theme === "red" ? "bg-red-700" : "bg-green-700"
      }`}
    >
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      <div>{children}</div>
    </div>
  );
}

/* Tailwind Custom Animations (add in globals.css if not available by default) */
/* 
@layer utilities {
  .animate-fade-in {
    @apply opacity-0 animate-[fadeIn_1s_ease-in-out_forwards];
  }
  .animate-fade-in-up {
    @apply opacity-0 translate-y-6 animate-[fadeInUp_1s_ease-in-out_forwards];
  }
  @keyframes fadeIn {
    to {
      opacity: 1;
    }
  }
  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}
*/
