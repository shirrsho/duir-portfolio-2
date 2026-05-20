import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';

function FloatingInput({ label, type = 'text', value, onChange, required }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value;

  return (
    <div className="relative">
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-inter ${
          isActive ? 'top-2 text-[10px] text-gold-500 font-semibold tracking-wider uppercase' : 'top-4 text-sm text-navy-900/40'
        }`}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full pt-7 pb-3 px-4 bg-ivory-50 border border-navy-900/10 rounded-lg focus:outline-none focus:border-gold-500 font-inter text-sm text-navy-900 transition-colors"
      />
    </div>
  );
}

function FloatingTextarea({ label, value, onChange, required }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value;

  return (
    <div className="relative">
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-inter ${
          isActive ? 'top-2 text-[10px] text-gold-500 font-semibold tracking-wider uppercase' : 'top-4 text-sm text-navy-900/40'
        }`}
      >
        {label}
      </label>
      <textarea
        value={value}
        onChange={onChange}
        required={required}
        rows={5}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full pt-7 pb-3 px-4 bg-ivory-50 border border-navy-900/10 rounded-lg focus:outline-none focus:border-gold-500 font-inter text-sm text-navy-900 transition-colors resize-none"
      />
    </div>
  );
}

const contactDetails = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Address',
    value: 'Arts Building (4th Floor), University of Dhaka, Dhaka-1000, Bangladesh',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: 'Phone',
    value: '+880 2 9661900-73 Ext. 4632',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Email',
    value: 'ir@du.ac.bd',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Office Hours',
    value: 'Sunday – Thursday: 9:00 AM – 5:00 PM',
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <PageHero
        tag="Get in Touch"
        title={<>Contact<br />the Department</>}
        subtitle="We welcome inquiries from prospective students, researchers, media, and partner institutions."
      />

      <section className="py-24 px-6 bg-white" ref={ref}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left: Contact Info + Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="section-tag mb-3">Find Us</p>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-navy-900 mb-8">
                Department Office
              </h2>

              <div className="space-y-6 mb-10">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-navy-900/5 flex items-center justify-center text-gold-500 flex-shrink-0">
                      {detail.icon}
                    </div>
                    <div>
                      <p className="section-tag mb-1">{detail.label}</p>
                      <p className="font-inter text-sm text-navy-900/70 leading-relaxed">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map embed placeholder */}
              <div className="rounded-xl overflow-hidden bg-ivory-100 border border-navy-900/8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.2765957536147!2d90.39611127602744!3d23.728153587876357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sUniversity%20of%20Dhaka!5e0!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="University of Dhaka Map"
                />
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="section-tag mb-3">Send a Message</p>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-navy-900 mb-8">
                Write to Us
              </h2>

              {submitted ? (
                <motion.div
                  className="p-10 rounded-xl bg-emerald-50 border border-emerald-200 text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="text-4xl mb-4">✓</div>
                  <h3 className="font-playfair text-2xl font-bold text-emerald-800 mb-2">
                    Message Sent
                  </h3>
                  <p className="font-inter text-sm text-emerald-600">
                    Thank you for reaching out. A member of our team will respond within 2 working days.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FloatingInput
                      label="Full Name"
                      value={form.name}
                      onChange={handleChange('name')}
                      required
                    />
                    <FloatingInput
                      label="Email Address"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      required
                    />
                  </div>

                  {/* Subject dropdown */}
                  <div className="relative">
                    <label className="absolute left-4 top-2 text-[10px] text-gold-500 font-semibold tracking-wider uppercase font-inter pointer-events-none">
                      Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={handleChange('subject')}
                      required
                      className="w-full pt-7 pb-3 px-4 bg-ivory-50 border border-navy-900/10 rounded-lg focus:outline-none focus:border-gold-500 font-inter text-sm text-navy-900/80 transition-colors appearance-none"
                    >
                      <option value="">Select a subject</option>
                      <option>Admissions Enquiry</option>
                      <option>Faculty Research Collaboration</option>
                      <option>Media & Press</option>
                      <option>Alumni Relations</option>
                      <option>General Enquiry</option>
                    </select>
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-900/30 pointer-events-none">▾</span>
                  </div>

                  <FloatingTextarea
                    label="Your Message"
                    value={form.message}
                    onChange={handleChange('message')}
                    required
                  />

                  <motion.button
                    type="submit"
                    className="w-full py-4 bg-navy-900 hover:bg-navy-800 text-white font-inter font-semibold text-sm rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-navy-900/20"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Send Message →
                  </motion.button>

                  <p className="font-inter text-xs text-navy-900/30 text-center">
                    We typically respond within 2 working days.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
