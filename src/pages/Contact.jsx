
import { motion } from 'framer-motion'
import './Contact.css'

const contactDetails = [
  {
    title: 'Phone Number',
    value: '+91 9600951250',
    link: 'tel:+919600951250',
    icon: '/public/icons/telephone.png',
  },
  {
    title: 'Email Address',
    value: 'lokeshvenkatesan2556@gmail.com',
    link: 'mailto:lokeshvenkatesan2556@gmail.com',
    icon: '/public/icons/gmail.png',
  },
]

const socialLinks = [
  {
    name: 'Instagram',
    username: '@lokii__05_',
    link: 'https://www.instagram.com/lokii__05_/',
    icon: '/icons/instagram.png',
    className: 'instagram',
  },
  {
    name: 'YouTube',
    username: 'YouTube Channel',
    link: 'https://www.youtube.com/',
    icon: '/icons/youtube.png',
    className: 'youtube',
  },
  {
    name: 'LinkedIn',
    username: 'Lokesh Venkatesan',
    link: 'https://www.linkedin.com/in/lokeshvenkatesan0256',
    icon: '/icons/linkedin.png',
    className: 'linkedin',
  },
  {
    name: 'GitHub',
    username: 'Lokesh0256',
    link: 'https://github.com/Lokesh0256',
    icon: '/icons/github.png',
    className: 'github',
  },
  {
    name: 'Twitter / X',
    username: '@Lokesh0256',
    link: 'https://twitter.com/Lokesh0256',
    icon: '/icons/x.png',
    className: 'twitter',
  },
]

export default function Contact() {
  return (
    <main className="contact-page">
      <div className="contact-container">

        {/* Page Heading */}
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <h1 className="contact-title">LET'S CONNECT</h1>
        </motion.div>

        {/* Contact Information */}
        <section className="contact-info-section">
          <motion.div
            className="contact-section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2>Contact Information</h2>
          </motion.div>

          <div className="contact-info-grid">
            {contactDetails.map((item, index) => (
              <motion.a
                key={item.title}
                href={item.link}
                className="contact-info-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -6 }}
              >
                <div className="contact-icon">
                  {item.title === 'Phone Number' ? '☎' : '✉'}
                </div>

                <div className="contact-info-text">
                  <h3>{item.title}</h3>
                  <p className="contact-value">{item.value}</p>
                  <p className="contact-hint">
                    {item.description}
                  </p>
                </div>

                <span className="contact-arrow">↗</span>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Social Media */}
        <section className="social-section">
          <motion.div
            className="contact-section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2>Find Me On Social Media</h2>
          </motion.div>

          <div className="social-grid">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-card ${social.className}`}
                aria-label={`Visit my ${social.name} profile`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -7,
                  scale: 1.02,
                }}
              >
                <div className="social-icon">
                  <img
                    src={social.icon}
                    alt={`${social.name} logo`}
                  />
                </div>

                <div className="social-info">
                  <h3>{social.name}</h3>
                  <p>{social.username}</p>
                </div>

                <span className="social-arrow">↗</span>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Bottom Message */}
        <motion.div
          className="contact-footer-message"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p>Thank you for visiting my portfolio!</p>
          <span>Looking forward to connecting with you.</span>
        </motion.div>

      </div>
    </main>
  )
}
