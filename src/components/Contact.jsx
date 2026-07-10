import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FiGithub, FiLinkedin, FiTwitter, FiSend } from 'react-icons/fi';
import SectionTitle from './SectionTitle';
import { personalInfo } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

const socialLinks = [
  { icon: FiGithub, href: personalInfo.social.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: personalInfo.social.twitter, label: 'Twitter' },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validateName = (name) => {
    if (!name.trim()) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
  };

  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) return 'Please enter a valid email address';
    return '';
  };

  const validateMessage = (message) => {
    if (!message.trim()) return 'Message is required';
    if (message.trim().length < 10) return 'Message must be at least 10 characters';
    return '';
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    let error = '';
    switch (field) {
      case 'name': error = validateName(formState.name); break;
      case 'email': error = validateEmail(formState.email); break;
      case 'message': error = validateMessage(formState.message); break;
    }
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing (if field was touched)
    if (touched[field]) {
      let error = '';
      switch (field) {
        case 'name': error = validateName(value); break;
        case 'email': error = validateEmail(value); break;
        case 'message': error = validateMessage(value); break;
      }
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Mark all fields as touched
    setTouched({ name: true, email: true, message: true });

    // Validate all fields
    const nameError = validateName(formState.name);
    const emailError = validateEmail(formState.email);
    const messageError = validateMessage(formState.message);

    setErrors({ name: nameError, email: emailError, message: messageError });

    if (nameError || emailError || messageError) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: formState.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };
  const orb1Ref = useParallax(-0.1, 6);
  const orb2Ref = useParallax(-0.25, 14);

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="py-24 md:py-32 section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-almost-black/40 via-deep-navy/10 to-almost-black/40 pointer-events-none" />

      {/* AI data stream background */}
      <DataStream />

      {/* Parallax decorative orbs */}
      <div
        ref={orb1Ref}
        className="absolute top-1/4 -right-32 w-[400px] h-[400px] bg-gradient-to-bl from-teal/[0.04] to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-1/4 -left-32 w-[300px] h-[300px] bg-gradient-to-tr from-blue-500/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          number="08"
          title="Get In Touch"
          subtitle="Contact"
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Info */}
          <div className="lg:col-span-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-muted-gray leading-relaxed mb-8"
            >
              I'm always interested in hearing about new opportunities, research collaborations, and interesting projects.
              Feel free to reach out — I'll get back to you as soon as I can.
            </motion.p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm">
                <HiMail className="w-5 h-5 text-teal" />
                <a href={`mailto:${personalInfo.email}`} className="text-light-gray hover:text-teal transition-colors duration-200">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <HiLocationMarker className="w-5 h-5 text-teal" />
                <span className="text-light-gray">{personalInfo.location}</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-light-gray hover:text-teal hover:bg-overlay/5 transition-all duration-200"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center mx-auto mb-4">
                  <FiSend className="w-6 h-6 text-teal" />
                </div>
                <h3 className="text-xl font-display font-semibold text-fg mb-2">Message sent!</h3>
                <p className="text-muted-gray text-sm">Thank you for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm text-light-gray mb-1.5">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formState.name}
                      onBlur={() => handleBlur('name')}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`w-full px-4 py-3 bg-overlay/5 border rounded-xl text-fg text-sm placeholder:text-muted-gray focus:outline-none focus:bg-overlay/10 transition-all duration-200 ${
                        errors.name && touched.name
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : 'border-border/10 focus:border-teal/50'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && touched.name && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-light-gray mb-1.5">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formState.email}
                      onBlur={() => handleBlur('email')}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full px-4 py-3 bg-overlay/5 border rounded-xl text-fg text-sm placeholder:text-muted-gray focus:outline-none focus:bg-overlay/10 transition-all duration-200 ${
                        errors.email && touched.email
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : 'border-border/10 focus:border-teal/50'
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && touched.email && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-light-gray mb-1.5">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    autoComplete="off"
                    value={formState.message}
                    onBlur={() => handleBlur('message')}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`w-full px-4 py-3 bg-overlay/5 border rounded-xl text-fg text-sm placeholder:text-muted-gray focus:outline-none focus:bg-overlay/10 transition-all duration-200 resize-none ${
                        errors.message && touched.message
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : 'border-border/10 focus:border-teal/50'
                    }`}
                    placeholder="Your message..."
                  />
                  {errors.message && touched.message && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>
                {submitError && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                    {submitError}
                  </motion.p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-3.5 bg-teal text-almost-black font-semibold rounded-xl hover:shadow-lg hover:shadow-teal/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-almost-black border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiSend className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
