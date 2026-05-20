import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  { num: '01', title: 'Check Eligibility', body: 'Review the minimum academic requirements for your chosen programme level.' },
  { num: '02', title: 'Prepare Documents', body: 'Gather transcripts, NID/passport, SOP, and reference letters (postgrad).' },
  { num: '03', title: 'Submit Application', body: 'Apply through the University of Dhaka\'s central admissions portal.' },
  { num: '04', title: 'Entrance Test', body: 'Sit the department\'s written admission examination.' },
  { num: '05', title: 'Viva / Interview', body: 'Shortlisted candidates attend an oral examination panel.' },
  { num: '06', title: 'Offer & Enrolment', body: 'Receive your conditional offer and complete online enrolment.' },
];

export default function AdmissionFlow() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-ivory-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">How to Apply</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">
            Admission Steps
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="relative bg-white rounded-xl p-7 border border-navy-900/8"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p className="font-playfair text-5xl font-bold text-navy-900/6 mb-3">{step.num}</p>
              <h3 className="font-inter font-semibold text-navy-900 text-base mb-2">{step.title}</h3>
              <p className="font-inter text-sm text-navy-900/55 leading-relaxed">{step.body}</p>

              {/* Connector arrow */}
              {i < steps.length - 1 && i % 3 !== 2 && (
                <div className="absolute top-1/2 -right-3 text-gold-500/40 hidden lg:block z-10">→</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
