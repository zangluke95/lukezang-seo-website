
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface ExperienceProps {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  skills: string[];
}

const ExperienceItem: React.FC<ExperienceProps> = ({ 
  title, 
  company, 
  location, 
  period, 
  responsibilities,
  skills 
}) => {
  return (
    <div className="mb-12 last:mb-0 group">
      <div className="timeline-dot bg-portfolio-blue group-hover:scale-125 transition-all duration-300"></div>
      <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-400 to-portfolio-blue h-1"></div>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
            <div>
              <div className="flex items-center mb-2">
                <Briefcase className="h-5 w-5 text-portfolio-blue mr-2" />
                <h3 className="text-xl font-bold text-portfolio-navy">{title}</h3>
              </div>
              <p className="text-portfolio-gray flex items-center">
                <MapPin className="h-4 w-4 text-portfolio-gray mr-2" />
                {company} | {location}
              </p>
            </div>
            <span className="time-period mt-2 md:mt-0 flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              {period}
            </span>
          </div>
          
          <ul className="list-disc pl-5 space-y-2 mb-4 marker:text-portfolio-blue">
            {responsibilities.map((responsibility, index) => (
              <li key={index} className="text-portfolio-gray">
                {responsibility}
              </li>
            ))}
          </ul>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {skills.map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-blue-50 text-portfolio-blue border-none hover:bg-blue-100 transition-colors">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      title: "Research Fellow",
      company: "Digital Markets Initiative, Public Utility Research Center",
      location: "Gainesville, FL",
      period: "Sep 2026 — Present",
      responsibilities: [
        "Documented median grid-interconnection wait times rising from 18 to 61 months since 2005 by analyzing Lawrence Berkeley National Laboratory data on approximately 38,200 connection requests for an authored report section.",
        "Supported a faculty-led regulatory research project on utility large-load tariffs for data centers by building charts comparing wait times, queue size, and reserve margins across U.S. grid regions.",
        "Sourced county-level datasets for the team's probit model estimating the likelihood of new data-center development."
      ],
      skills: ["Data Analysis", "Data Visualization", "Research", "Excel"]
    },
    {
      title: "Team Leader — 1st Place",
      company: "SIFMA Foundation Stock Market Game, North Jersey Region",
      location: "North Jersey, NJ",
      period: "Oct 2025 — Dec 2025",
      responsibilities: [
        "Placed 1st of approximately 2,000 teams with a 36% simulated return over 10 weeks, leading a four-person team managing a $100,000 technology portfolio selected on revenue growth and earnings momentum.",
        "Tracked weekly performance against benchmark indices and rebalanced holdings after each earnings release."
      ],
      skills: ["Portfolio Management", "Equity Research", "Team Leadership"]
    },
    {
      title: "Team Leader — 1st Place",
      company: "Financial Planning Academy National Case Competition",
      location: "Wayne, NJ",
      period: "Jul 2023 — Aug 2023",
      responsibilities: [
        "Won 1st place of seven teams, leading a five-person team through a comprehensive client financial plan and presenting final recommendations to judges.",
        "Built a plan toward a $5.6M retirement goal for a case client carrying $463K+ in debt, structuring debt repayment, insurance, housing, and a cash-flow budget.",
        "Projected $5.7M by age 65 by modeling a 401(k) strategy with 7% contributions and an employer match."
      ],
      skills: ["Financial Planning", "Case Analysis", "Presentation"]
    },
    {
      title: "Team Member",
      company: "Leadership Development Program, Warrington College of Business",
      location: "Gainesville, FL",
      period: "Sep 2026 — Nov 2026",
      responsibilities: [
        "Recruited volunteers and raised donations for Jungle Friends Primate Sanctuary through tabling and flyer outreach.",
        "Co-developed and delivered the team's final presentation on project results and community engagement."
      ],
      skills: ["Leadership", "Community Engagement", "Presentation"]
    },
    {
      title: "Intern",
      company: "Beyond Young Academy",
      location: "Millburn, NJ",
      period: "Sep 2025 — Jun 2026",
      responsibilities: [
        "Coordinated makeup-class scheduling and follow-up with parents of approximately 30 students, keeping records current by digitizing daily attendance in Microsoft Excel.",
        "Promoted enrollment at a Pre-K–Grade 10 academy with posters, ads, and social media content built in Canva."
      ],
      skills: ["Client Service", "Excel", "Canva", "Operations"]
    },
    {
      title: "Summer Tennis Camp Coach",
      company: "Centercourt Athletic Club of Chatham",
      location: "Chatham, NJ",
      period: "Summers 2024 — 2026",
      responsibilities: [
        "Earned private-lesson clients through positive parent feedback while teaching approximately 25 campers ages 4–8 each week.",
        "Maintained zero safety incidents across approximately 100 campers per summer by enforcing on-court safety protocols."
      ],
      skills: ["Coaching", "Client Service", "Leadership"]
    },
    {
      title: "Curiosity & Academic Drive",
      company: "Millburn High School",
      location: "Millburn NJ, United States",
      period: "Sep '22 — Jun '26",
      responsibilities: [
        "Rigorous coursework with AP depth and Columbia SHP enrichment, reflecting curiosity, persistence, and high academic standards.",
        "Applied advanced AI knowledge and courage to tackle real-world challenges, mastering the latest AI agent concepts and staying at the forefront of innovation.",
        "Creator of multiple YouTube channels—spanning AI education, music therapy, ASMR music, and teen podcasts—using SEO and storytelling to share knowledge and inspire calm creativity worldwide",
      ],
      skills: ["Time Management", "Love to learn", "AI", "Computer Science"]
    },
    {
      title: "Leadership in Music & Sports",
      company: "Millburn High School, NJYS, and All-State Ensembles",
      location: "New Jersey, USA",
      period: "Sep '22 — Jun '26",
      responsibilities: [
        "Clarinetist with eight years of study and NJMEA All-State recognition, performing to inspire collaboration and belonging.",
        "Ten-year tennis player and team captain, demonstrating persistence, sportsmanship, and coaching leadership.",
        "Fencing varsity manager ensuring team organization, readiness, and a positive competitive spirit",
        "Balances arts and athletics with focus, discipline, and a commitment to continual growth."
      ],
      skills: ["Music", "Tennis", "Team Management", "All-State", "Coaching", "work with kids", "Leadership"]
    },
    {
      title: "Service, Mentorship & Community Impact",
      company: "Zoo, Guardians of the Generations, and Local Tennis Clubs",
      location: "New Jersey, NJ, USA",
      period: "Sep '22 — Jun '26",
      responsibilities: [
        "400+ volunteer hours across zoo education, youth coaching, and digital literacy programs for seniors.",
        "Founder of Guardians of the Generations, a nonprofit initiative teaching seniors scam prevention and technology confidence.",
        "Designs websites for small businesses, community groups, and his own tennis coaching and nonprofit projects to help others grow online.",
        "Driven by a belief that technology and creativity can make life more connected, compassionate, and accessible for all"
      ],
      skills: ["volunteering", "Programming", "Competitive Programming", "Creative", "Passionate to learn", "Coaching"]
    },
  ];

  return (
    <section id="experience" className="py-16 md:py-24 bg-gradient-to-br from-gray-100 to-gray-50 relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234b5563' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}></div>
      </div>
      
      <div className="section-container relative z-10">
        <div className="flex items-center justify-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
            <Briefcase className="h-8 w-8 text-portfolio-blue" />
          </div>
          <h2 className="section-title mb-0">Experience</h2>
        </div>
        <p className="section-subtitle">
          Finance, research, leadership, and client-service experience — from UF research and national competitions to coaching and community work
        </p>
        
        <div className="mt-16 timeline-container">
          {experiences.map((experience, index) => (
            <ExperienceItem
              key={index}
              title={experience.title}
              company={experience.company}
              location={experience.location}
              period={experience.period}
              responsibilities={experience.responsibilities}
              skills={experience.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
