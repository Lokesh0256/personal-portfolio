
import { motion } from 'framer-motion'
import './About.css'

const skillCategories = [
  {
    title: 'Programming',
    skills: ['Java', 'Python', 'C'],
  },
  {
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend Development',
    skills: ['Node.js', 'Express'],
  },
  {
    title: 'Database',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code','Vercel','Render'],
  },
  {
    title: 'Soft Skills',
    skills: [
      'Communication',
      'Leadership',
      'Problem-solving',
      'Creative Thinking',
      'Innovation',
    ],
  },
]

const education = [
  {
    qualification: 'B.E. Computer Science and Engineering',
    institution: 'KCG College of Technology, Chennai.',
    result: '8.17 CGPA',
    year: '2023 – Present',
    description:
      'Currently pursuing my undergraduate degree in Computer Science and Engineering, with a strong passion for learning and exploring new technologies. Actively participating in technical competitions and collaborative activities to develop innovative solutions to real-world problems. Committed to continuous learning, personal growth, and transforming creative ideas into meaningful solutions.',
  },
  {
    qualification: 'Higher Secondary (12th)',
    institution: 'Holy Cross Matriculation Higher Secondary School, Vellore',
    result: '88%',
    year: '2023',
    description:
      'Completed my Higher Secondary Education with a strong academic foundation, developing essential knowledge and skills that prepared me for undergraduate studies in engineering. Built an interest in analytical thinking, problem-solving, and continuous learning, laying the groundwork for my journey in technology and innovation.',
  },
  {
    qualification: 'SSLC (10th)',
    institution: 'Ethiraj Matriculation Higher Secondary School, Vellore',
    result: null,
    year: '2021',
    description:
      'Completed my secondary school education while actively exploring extracurricular interests. Participated in sports activities and art competitions, which helped develop my creativity, teamwork, and confidence. Also enjoyed taking part in various school events and extracurricular activities.',
  },
]

export default function About() {
  return (
    <main className="about-page">
      <div className="about-container">

        {/* Left Column */}
        <section className="about-left">

          {/* Profile Photo */}
          <motion.div
            className="about-photo-section"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-photo-wrapper">
              <div className="about-photo-backdrop" />

              <img
                src="/about.jpg"
                alt="About me"
                className="about-photo"
              />
            </div>
          </motion.div>

          {/* Skills */}
          <section className="skills-section">
            <motion.div
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-subtitle">WHAT I KNOW</p>
              <h2>My Skills</h2>
            </motion.div>

            <div className="skills-grid">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  className="skill-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  whileHover={{
                    scale: 1.03,
                    y: -7,
                  }}
                >
                  <h3>{category.title}</h3>

                  <div className="skill-tags">
                    {category.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </section>

        {/* Right Column */}
        <section className="about-right">

          {/* About Introduction */}
          <motion.section
            className="about-intro"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="section-subtitle">GET TO KNOW ME</p>

            <h1 className="about-title">About Me</h1>

            <p className="about-description">
              I am currently pursuing a B.E. in Computer Science and
              Engineering at KCG College of Technology, with a strong
              interest in software development and building scalable,
              user-friendly web applications. I am enhancing my MERN
              Stack expertise through hands-on projects and continuous
              learning. My technical skills include C, Python, Java,
              and modern development technologies. I also bring
              communication, leadership, problem-solving, creative
              thinking, and innovation skills. My goal is to become a
              proficient Full Stack Developer and contribute to
              impactful technology solutions.
            </p>
          </motion.section>

          {/* Education Timeline */}
          <section className="education-section">
            <motion.div
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-subtitle">MY ACADEMIC JOURNEY</p>
              <h2>Education</h2>
            </motion.div>

            <div className="education-timeline">
              {education.map((item, index) => (
                <motion.article
                  className="education-item"
                  key={item.qualification}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.15,
                  }}
                >
                  <div className="timeline-marker">
                    <span />
                  </div>

                  <div className="education-card">
                    <div className="education-card-top">
                      <span className="education-year">
                        {item.year}
                      </span>

                      {item.result && (
                        <span className="education-result">
                          {item.result}
                        </span>
                      )}
                    </div>

                    <h3>{item.qualification}</h3>

                    <h4>{item.institution}</h4>

                    <p>{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </section>

      </div>
    </main>
  )
}

