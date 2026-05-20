import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const programs = {
  Bachelor: {
    degree: "Bachelor of Social Science (BSS)",
    duration: "4 Years",
    credits: "120",
    career: ["Diplomat / Foreign Service Officer", "Policy Analyst", "NGO Programme Officer", "Journalist / Commentator", "Academic Researcher"],
    courses: [
      { sem: "Year 1", items: ["Introduction to International Relations", "History of Modern Diplomacy", "Political Economy", "Research Methodology"] },
      { sem: "Year 2", items: ["International Law & Organisations", "South Asian Politics", "Foreign Policy Analysis", "Geopolitics"] },
      { sem: "Year 3", items: ["Security Studies", "Conflict Resolution", "Development Studies", "Global Governance"] },
      { sem: "Year 4", items: ["Dissertation", "Internship (Embassy/NGO/Think Tank)", "Contemporary Issues Seminar", "Electives (2)"] },
    ],
  },
  Masters: {
    degree: "Master of Social Science (MSS)",
    duration: "2 Years",
    credits: "60",
    career: ["Senior Diplomat", "Policy Director", "International Consultant", "Think-Tank Fellow", "UN Programme Specialist"],
    courses: [
      { sem: "Semester 1", items: ["Advanced IR Theory", "International Political Economy", "Research Design", "Elective (1)"] },
      { sem: "Semester 2", items: ["Diplomacy & Negotiation", "Regional Studies", "Global Security", "Elective (1)"] },
      { sem: "Semester 3", items: ["Thesis Proposal & Seminar", "Advanced Electives (2)"] },
      { sem: "Semester 4", items: ["Thesis (Supervised Research)"] },
    ],
  },
  PhD: {
    degree: "Doctor of Philosophy (PhD)",
    duration: "3–5 Years",
    credits: "N/A",
    career: ["University Professor", "Senior Research Fellow", "Policy Advisor (Government)", "International Organisation Executive", "Think-Tank Director"],
    courses: [
      { sem: "Phase 1", items: ["Doctoral Coursework & Seminars", "Literature Review Workshop", "Research Proposal Development"] },
      { sem: "Phase 2", items: ["Fieldwork & Data Collection", "Supervisory Committee Meetings"] },
      { sem: "Phase 3", items: ["Thesis Writing & Revision", "International Conference Presentations"] },
      { sem: "Phase 4", items: ["Thesis Submission & Defence", "Post-defence Revisions"] },
    ],
  },
};

function CourseAccordion({ courses }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-2 mt-6">
      {courses.map((c, i) => (
        <div key={c.sem} className="border border-navy-900/10 rounded-lg overflow-hidden">
          <button
            className="w-full flex items-center justify-between px-5 py-4 font-inter font-semibold text-sm text-navy-900 hover:bg-ivory-100 transition-colors text-left"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span>{c.sem}</span>
            <motion.span
              animate={{ rotate: open === i ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-gold-500 text-lg font-light"
            >
              +
            </motion.span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="px-5 pb-4 space-y-2">
                  {c.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 font-inter text-sm text-navy-900/65">
                      <span className="w-1 h-1 rounded-full bg-gold-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function ProgramTabs() {
  const tabs = Object.keys(programs);
  const [active, setActive] = useState('Bachelor');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const prog = programs[active];

  return (
    <section className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">Choose Your Path</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">Our Degrees</h2>
        </motion.div>

        {/* Tab Bar */}
        <motion.div
          className="flex gap-1 bg-ivory-100 p-1 rounded-xl w-fit mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`relative px-6 py-2.5 rounded-lg font-inter text-sm font-semibold transition-colors duration-200 ${
                active === tab ? 'text-navy-900' : 'text-navy-900/50 hover:text-navy-900/80'
              }`}
            >
              {active === tab && (
                <motion.div
                  layoutId="tab-bg"
                  className="absolute inset-0 bg-white rounded-lg shadow-sm"
                  transition={{ type: 'spring', duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{tab === 'PhD' ? 'MPhil / PhD' : tab === 'Masters' ? "Master's" : "Bachelor's"}</span>
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid lg:grid-cols-2 gap-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {/* Left: Program info */}
            <div>
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-navy-900 mb-3">{prog.degree}</h3>
              <div className="flex gap-6 mb-6">
                <div>
                  <p className="section-tag mb-1">Duration</p>
                  <p className="font-inter font-semibold text-navy-900">{prog.duration}</p>
                </div>
                {prog.credits !== 'N/A' && (
                  <div>
                    <p className="section-tag mb-1">Credits</p>
                    <p className="font-inter font-semibold text-navy-900">{prog.credits}</p>
                  </div>
                )}
              </div>

              <p className="section-tag mb-3">Career Outcomes</p>
              <ul className="space-y-2">
                {prog.career.map((c) => (
                  <li key={c} className="flex items-center gap-3 font-inter text-sm text-navy-900/70">
                    <span className="w-5 h-5 rounded-full bg-gold-500/15 text-gold-500 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {c}
                  </li>
                ))}
              </ul>

              <button className="mt-8 px-7 py-3.5 bg-navy-900 hover:bg-navy-800 text-white font-inter font-semibold text-sm rounded transition-colors">
                Download Prospectus
              </button>
            </div>

            {/* Right: Curriculum */}
            <div>
              <p className="section-tag mb-1">Curriculum Overview</p>
              <p className="font-inter text-sm text-navy-900/50 mb-2">Click a year/semester to expand courses.</p>
              <CourseAccordion courses={prog.courses} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
