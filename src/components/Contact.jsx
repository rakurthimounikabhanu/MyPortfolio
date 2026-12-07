
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Mail,
  Briefcase,
  Send,
  Code2,
  MapPin,
  ArrowUpRight,
  Camera ,
  Video,
  Sparkles,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const EMAIL_SERVICE_ID = "service_dgt7k0k";
const EMAIL_TEMPLATE_ID = "template_m3fc6h8";
const EMAIL_PUBLIC_KEY = "rw5HrQLOrh6HET3ff";

const socialLinks = [
  {
    name: "Briefcase",
    icon: Briefcase,
    url: "https://www.linkedin.com/in/mounika-bhanu-rakurthi-723b80333/",
  },
  {
    name: "Code2",
    icon: Code2,
    url: "https://github.com/rakurthimounikabhanu",
  },
  {
    name: "Camera ",
    icon: Camera ,
    url: "https://www.instagram.com/buildwithbhanu?stkn=c2k1Nmg1M24zMzNq",
  },
  {
    name: "Video",
    icon: Video,
    url: "https://youtube.com/@buildwithbhanu_1m?si=avykdbQ3S8bPemfG",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      EMAIL_SERVICE_ID === "service_dgt7k0k" ||
      EMAIL_TEMPLATE_ID === "template_m3fc6h8" ||
      EMAIL_PUBLIC_KEY === "rw5HrQLOrh6HET3ff"
    ) {
      setStatus("config");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        formData,
        { publicKey: EMAIL_PUBLIC_KEY }
      );

      setStatus("success");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative bg-[#080808] py-28 px-6 md:px-10 overflow-hidden"
      >
        <div className="absolute top-20 right-0 w-80 h-80 bg-[#D4AF37]/5 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-[#D4AF37] text-xs uppercase tracking-[0.35em] mb-4">
              Get In Touch
            </p>

            <h2 className="text-4xl md:text-6xl font-serif text-white">
              Let's <span className="gold-text">Connect.</span>
            </h2>

            <p className="text-gray-400 max-w-2xl mt-6 leading-7">
              Have an exciting opportunity, a project idea,
              or simply want to connect? I'd love to hear from you.
            </p>

            <div className="w-20 h-[2px] bg-[#D4AF37] mt-7" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

            {/* LEFT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-10">
                <Sparkles
                  size={30}
                  className="text-[#D4AF37] mb-5"
                />

                <h3 className="text-3xl font-serif text-white mb-4">
                  Let's Build Something
                  <span className="gold-text"> Extraordinary.</span>
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  I'm open to internship opportunities,
                  collaborations, interesting projects and
                  connecting with people who love technology
                  and innovation.
                </p>
              </div>

              {/* CONTACT CARDS */}
              <div className="space-y-4">

                <a
                  href="mailto:YOUR_EMAIL@gmail.com"
                  className="contact-info-card flex items-center gap-5 p-5 rounded-xl"
                >
                  <div className="contact-icon">
                    <Mail size={23} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-gray-500 text-xs mb-1">
                      Email Me
                    </p>
                    <p className="text-white text-sm break-all">
                      rakurthimounikabhanu@gmail.com
                    </p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-[#D4AF37]"
                  />
                </a>

                <div className="contact-info-card flex items-center gap-5 p-5 rounded-xl">
                  <div className="contact-icon">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-xs mb-1">
                      Location
                    </p>
                    <p className="text-white text-sm">
                      Amalapuram, India
                    </p>
                  </div>
                </div>

              </div>

              {/* SOCIAL LINKS */}
              <div className="mt-10">
                <p className="text-white text-sm font-semibold mb-5">
                  Find Me On
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="contact-social"
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>

            </motion.div>

            {/* RIGHT SIDE - FORM */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="contact-form-card p-7 md:p-10 rounded-2xl"
            >
              <div className="mb-8">
                <p className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] mb-3">
                  Send A Message
                </p>

                <h3 className="text-2xl font-serif text-white">
                  Get In Touch With Me
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label htmlFor="from_name" className="contact-label">
                    Your Name
                  </label>

                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className="contact-input"
                  />
                </div>

                <div>
                  <label htmlFor="from_email" className="contact-label">
                    Your Email
                  </label>

                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    className="contact-input"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="contact-label">
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    maxLength={150}
                    className="contact-input"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="contact-label">
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={3000}
                    className="contact-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="contact-submit"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={17} />
                    </>
                  )}
                </button>

                {status === "success" && (
                  <p role="status" className="text-green-400 text-sm flex gap-2 items-center">
                    <CheckCircle2 size={17} />
                    Message sent successfully!
                  </p>
                )}

                {status === "error" && (
                  <p role="alert" className="text-red-400 text-sm">
                    Unable to send your message. Please try again.
                  </p>
                )}

                {status === "config" && (
                  <p role="alert" className="text-yellow-400 text-sm">
                    Please configure your EmailJS credentials first.
                  </p>
                )}

              </form>
            </motion.div>

          </div>

          {/* COLLABORATION BANNER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="collaboration-banner mt-24 p-9 md:p-14 rounded-2xl text-center"
          >
            <Sparkles
              size={30}
              className="text-[#D4AF37] mx-auto mb-5"
            />

            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4">
              Have An Idea?
            </p>

            <h3 className="text-3xl md:text-5xl font-serif text-white">
              Let's Create Something
              <span className="gold-text"> Amazing.</span>
            </h3>

            <p className="text-gray-400 text-sm mt-5 max-w-xl mx-auto leading-7">
              Great ideas begin with a conversation.
              Let's connect, collaborate and turn ideas into reality.
            </p>

            <a
              href="mailto:YOUR_EMAIL@gmail.com?subject=Let's%20Collaborate"
              className="inline-flex items-center gap-3 mt-8 contact-cta"
            >
              Let's Collaborate
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="portfolio-footer">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">

          <div className="flex flex-col md:flex-row items-center justify-between gap-7">

            <a href="#home" className="footer-brand">
              MB<span>.</span>
            </a>

            <p className="text-gray-500 text-xs text-center leading-6">
              Learning. Building. Growing.
              <br />
              Designed & Developed by Mounika Bhanu.
            </p>

            <div className="flex gap-5">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="footer-social"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

          </div>

          <div className="border-t border-[#D4AF37]/15 mt-8 pt-7 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-gray-600 text-xs">
              © {new Date().getFullYear()} Mounika Bhanu. All rights reserved.
            </p>

            <a
              href="#home"
              className="text-[#D4AF37] text-xs hover:text-white transition-colors"
            >
              Back to top ↑
            </a>
          </div>

        </div>
      </footer>
    </>
  );
}

export default Contact;