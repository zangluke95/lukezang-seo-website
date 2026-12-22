
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AboutSection: React.FC = () => {
  const qualities = [
    { title: "Problem Solver", description: "Analytical approach to complex problems" },
    { title: "Empathy‑led innovator", description: "Committed to knowledge sharing" },
    { title: "All‑State Clarinetist", description: "Lighting up more lives with music" },
    { title: "AI Tech Enthusiast", description: "Continuously upskilling in new technologies" }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-8 border-blue-300"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 rounded-full border-8 border-blue-300"></div>
        <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full bg-blue-200"></div>
      </div>
      
      <div className="section-container relative z-10">
        <h2 className="section-title relative inline-block">
          About Me
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-portfolio-blue"></span>
        </h2>
        <p className="section-subtitle">
          UF Warrington finance student and founder of Aiosloop, building websites and AI agents for small businesses.
        </p>
        
        <div className="mt-12">
          <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-r from-white to-blue-50">
            <CardContent className="p-8">
              <div className="prose max-w-none">
                <p className="mb-4 text-lg leading-relaxed">
                   <span className="highlight font-semibold">Curiosity drives everything</span>—how markets work, how code shapes behavior, and how empathy turns ideas into impact. I study finance at the University of Florida's Warrington College of Business (BSBA Finance, minor in Information Systems, Class of 2030), where I made the Fall 2026 Dean's List with a 4.00 GPA. I am a Research Fellow at UF's Digital Markets Initiative — analyzing roughly 38,200 grid-interconnection requests — and Bloomberg Market Concepts certified. Earlier, I led teams to 1st place in the SIFMA Stock Market Game (about 2,000 teams, 36% simulated return) and the Financial Planning Academy National Case Competition. Before UF, I graduated from Millburn High School (ACT 36), where I led clarinet in state and regional ensembles.
                </p>
                
                <p className="mb-4 text-lg leading-relaxed">
                   <span className="highlight font-semibold">Care shows up in the users chosen:</span> co‑founder of Guardians of the Generations, designing digital‑safety workshops that help older adults spot scams, secure devices, and feel confident online. Coaching youth tennis and volunteering at Turtle Back Zoo deepen patience, clear communication, and a respect for how people learn differently—principles carried into every project brief and code review. The goal is always the same: listen first, build second, iterate until it serves real needs with clarity and reliability.                </p>

                <p className="mb-6 text-lg leading-relaxed">
                  <span className="highlight font-semibold">I also run <a href="https://aiosloop.com" target="_blank" rel="noopener noreferrer" className="text-portfolio-blue hover:underline">Aiosloop</a></span>, my AI agency building websites and AI agents for small businesses — practical tools, plain pricing, and work a small shop can actually use. Finance gives me the numbers; building gives me the proof.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                  {qualities.map((quality, index) => (
                    <Card key={index} className="border-none bg-blue-50 hover:bg-blue-100 transition-colors duration-300">
                      <CardContent className="p-4 text-center">
                        <h3 className="font-bold text-lg text-portfolio-blue mb-1">{quality.title}</h3>
                        <p className="text-sm text-portfolio-gray">{quality.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8 p-5 border-l-4 border-portfolio-blue bg-blue-50 rounded">
                  <p className="text-lg italic text-portfolio-navy">
                    "Sharing knowledge while continually upskilling in AI to turn complex challenges into clear, reliable systems that help people.
</p>                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
