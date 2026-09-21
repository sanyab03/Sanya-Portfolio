

// // import React from 'react';
// // import '../styles/Experience.css';
// // import AmdocsLogo from '../assets/amdocs.png';
// // import CelestAiLogo from '../assets/celestai.png';
// // import EducareLogo from '../assets/Educare.png';

// // const experienceData = [
// //   {
// //     id: 'amdocs',
// //     role: 'Software Developer',
// //     duration: 'August 2025 - Present',
// //     company: 'Amdocs',
// //     description:
// //       'Investigated and reproduced reported issues to support debugging, root cause analysis, and timely bug resolution. Built React-based enhancements for internal tools and worked closely with developers to verify fixes and improve existing features. Used SQL and Linux for troubleshooting, validating changes, and supporting day-to-day tasks.',
// //     image: AmdocsLogo,
// //     darkLogo: true,
// //   },
// //   {
// //     id: 'celesti',
// //     role: 'Frontend Developer Intern',
// //     duration: 'Dec 2024 - Feb 2025',
// //     company: 'Celesti Ai',
// //     description:
// //       'Contributed to the development of the company website and the Music Room platform by building responsive user interfaces using React, Next.js, and Tailwind CSS. Converted Figma designs into reusable, maintainable components while collaborating with design and backend teams to deliver intuitive and user-focused features.',
// //     image: CelestAiLogo,
// //   },
// //   {
// //     id: 'grow4tech',
// //     role: 'Frontend Developer Intern',
// //     duration: 'Apr 2024 - Sep 2024',
// //     company: 'Educare Grow4tech Technologies',
// //     description:
// //       'Developed responsive frontends for a website rental platform and an e-commerce application using React and JavaScript. Built interfaces from design mockups, integrated REST APIs, and worked closely with backend developers to deliver a seamless and responsive user experience.',
// //     image: EducareLogo,
// //   },
// // ];

// // export default function Experience() {
// //   return (
// //     <section className="experience-section" id="experience">
// //       <h2 className="experience-section-title">Experience</h2>

// //       {experienceData.map((exp) => (
// //         <div className="experience-item" key={exp.id}>
// //           <div className="experience-content">
// //             <h1 className="experience-role">{exp.role}</h1>
// //             <p className="experience-duration">{exp.duration}</p>
// //             <p className="company-name">{exp.company}</p>
// //             <p className="experience-description">{exp.description}</p>
// //           </div>

// //           <div className="experience-image-wrapper">
// //             <div
// //               className={`experience-image-card${
// //                 exp.darkLogo ? ' experience-image-card--dark' : ''
// //               }`}
// //             >
// //               <img src={exp.image} alt={`${exp.company} logo`} />
// //             </div>
// //           </div>
// //         </div>
// //       ))}
// //     </section>
// //   );
// // }



// import React from 'react';
// import '../styles/Experience.css';
// import AmdocsLogo from '../assets/amdocs.png';
// import CelestAiLogo from '../assets/celestai.png';
// import EducareLogo from '../assets/Educare.png';

// const experienceData = [
// {
// id: 'amdocs',
// role: 'Software Developer',
// duration: 'August 2025 — Present',
// company: 'Amdocs',
// description:
// 'Investigated and reproduced reported issues to support debugging, root cause analysis, and timely bug resolution. Built React-based enhancements for internal tools and worked closely with developers to verify fixes and improve existing features. Used SQL and Linux for troubleshooting, validating changes, and supporting day-to-day tasks.',
// image: AmdocsLogo,
// darkLogo: true,
// },
// {
// id: 'celesti',
// role: 'Frontend Developer Intern',
// duration: 'Dec 2024 — Feb 2025',
// company: 'Celesti Ai',
// description:
// 'Contributed to the development of the company website and the Music Room platform by building responsive user interfaces using React, Next.js, and Tailwind CSS. Converted Figma designs into reusable, maintainable components while collaborating with design and backend teams.',
// image: CelestAiLogo,
// },
// {
// id: 'grow4tech',
// role: 'Frontend Developer Intern',
// duration: 'Apr 2024 — Sep 2024',
// company: 'Educare Grow4tech Technologies',
// description:
// 'Developed responsive frontends for a website rental platform and an e-commerce application using React and JavaScript. Built interfaces from design mockups, integrated REST APIs, and worked closely with backend developers to deliver responsive user experiences.',
// image: EducareLogo,
// },
// ];

// export default function Experience() {
// return ( <section className="experience-section" id="experience"> <div className="experience-header"> <span className="section-number">02</span> <h2>Experience</h2> </div>


//   <div className="experience-list">
//     {experienceData.map((exp, index) => (
//       <article className="experience-item" key={exp.id}>
//         <div className="experience-index">
//           <span>0{index + 1}</span>
//         </div>

//         <div className="experience-content">
//           <div className="experience-top">
//             <div>
//               <p className="experience-company">{exp.company}</p>
//               <h3 className="experience-role">{exp.role}</h3>
//             </div>

//             <p className="experience-duration">{exp.duration}</p>
//           </div>

//           <p className="experience-description">
//             {exp.description}
//           </p>
//         </div>

//         <div className="experience-image-wrapper">
//           <div
//             className={`experience-image-card${
//               exp.darkLogo ? ' experience-image-card--dark' : ''
//             }`}
//           >
//             <img
//               src={exp.image}
//               alt={`${exp.company} logo`}
//             />
//           </div>
//         </div>
//       </article>
//     ))}
//   </div>
// </section>


// );
// }



import React from 'react';
import '../styles/Experience.css';

import AmdocsLogo from '../assets/amdocs.png';
import CelestAiLogo from '../assets/celestai.png';
import EducareLogo from '../assets/Educare.png';

const experienceData = [
  {
    id: 'amdocs',
    number: '01',
    role: 'Software Developer',
    duration: 'August 2025 — Present',
    company: 'Amdocs',
    description:
      'Work across debugging, internal tools, and application support, turning reported issues into reproducible problems and actionable fixes.',
    highlights: [
      'Investigate and reproduce issues using SQL and Linux, helping identify root causes and validate fixes.',
      'Build and improve React-based internal tools while working with developers to enhance existing workflows.',
      'Use AI-assisted development and prompt-driven workflows to support troubleshooting, code understanding, and development tasks.',
    ],
    skills: ['React', 'SQL', 'Linux', 'Java', 'AI-Assisted Development'],
    image: AmdocsLogo,
    darkLogo: true,
  },
  {
    id: 'celesti',
    number: '02',
    role: 'Frontend Developer Intern',
    duration: 'Dec 2024 — Feb 2025',
    company: 'Celesti Ai',
    description:
      'Built responsive web experiences across the company website and Music Room platform, translating designs into reusable interfaces.',
    highlights: [
      'Developed responsive interfaces using React, Next.js, and Tailwind CSS.',
      'Converted Figma designs into reusable and maintainable frontend components.',
      'Worked with the team to refine interfaces and deliver consistent user-focused experiences.',
    ],
    skills: ['Tailwind CSS', 'React', 'Next.js', 'JavaScript'],
    image: CelestAiLogo,
  },
  {
    id: 'grow4tech',
    number: '03',
    role: 'Frontend Developer Intern',
    duration: 'Apr 2024 — Sep 2024',
    company: 'Educare Grow4tech Technologies',
    description:
      'Developed responsive interfaces for web-based rental and e-commerce applications, connecting frontend experiences with real application data.',
    highlights: [
      'Built responsive interfaces using JavaScript, React, and CSS from design mockups.',
      'Integrated REST APIs to connect frontend components with application data.',
      'Collaborated with backend developers to improve usability and create consistent user experiences.',
    ],
    skills: ['JavaScript', 'CSS3', 'React', 'REST APIs'],
    image: EducareLogo,
  },
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-header">
        <span className="section-number">02</span>

        <div>
          <p className="experience-eyebrow">Where I've worked</p>
          <h2>Experience</h2>
        </div>
      </div>

      <div className="experience-list">
        {experienceData.map((exp) => (
          <article className="experience-item" key={exp.id}>
            {/* Number */}
            <div className="experience-index">
              <span>{exp.number}</span>
            </div>

            {/* Main Content */}
            <div className="experience-content">
              <div className="experience-top">
                <div>
                  <p className="experience-company">
                    {exp.company}
                  </p>

                  <h3 className="experience-role">
                    {exp.role}
                  </h3>
                </div>

                <p className="experience-duration">
                  {exp.duration}
                </p>
              </div>

              <p className="experience-intro">
                {exp.description}
              </p>

              <div className="experience-highlights">
                {exp.highlights.map((highlight, index) => (
                  <div
                    className="experience-highlight"
                    key={index}
                  >
                    <span className="highlight-dot">+</span>
                    <p>{highlight}</p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="experience-skills">
                <span className="skills-label">
                  Worked with
                </span>

                <div className="skills-list">
                  {exp.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Company Logo */}
            <div className="experience-image-wrapper">
              <div
                className={`experience-image-card ${
                  exp.darkLogo
                    ? 'experience-image-card--dark'
                    : ''
                }`}
              >
                <img
                  src={exp.image}
                  alt={`${exp.company} logo`}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
