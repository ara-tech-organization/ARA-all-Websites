import { useEffect, useState } from 'react'
import './App.css'

const SECTIONS = [
  {
    title: '1. About ARA HumanSync',
    body: [
      'ARA HumanSync is a Human Resource and Workforce Management application developed and operated by ARA Discover Technologies.',
      'The application is designed to help businesses and organizations manage employees, attendance, leave, tasks, approvals, and other workforce-related operations.',
      'Organizations may subscribe to or use ARA HumanSync to manage their employees and organizational activities.',
    ],
  },
  {
    title: '2. Information We Collect',
    body: [
      'Depending on the features used and the organization using ARA HumanSync, we may collect information such as:',
    ],
    list: [
      'Name and employee details',
      'Email address and mobile number',
      'Employee ID and designation',
      'Department and organizational information',
      'Attendance and working-hour records',
      'Leave requests and leave records',
      'Task and work-related information',
      'Approval and workflow information',
      'Profile information',
      'Device and application information',
      'Login and account-related information',
    ],
    after: ['We collect only the information reasonably required to provide and improve ARA HumanSync services.'],
  },
  {
    title: '3. Attendance and Location Information',
    body: [
      'ARA HumanSync may collect location information when location-based attendance or other workforce management features are enabled by the user’s organization.',
      'Location information may be used to verify attendance, workplace location, or other authorized organizational activities.',
      'Location access is subject to device permissions and applicable application features.',
    ],
  },
  {
    title: '4. How We Use Your Information',
    body: ['We may use collected information to:'],
    list: [
      'Create and manage user accounts',
      'Provide employee and workforce management services',
      'Record and manage attendance',
      'Process leave requests and approvals',
      'Manage tasks and organizational workflows',
      'Provide application features and services',
      'Maintain application security',
      'Provide customer and technical support',
      'Improve application performance and user experience',
      'Prevent unauthorized access or misuse',
      'Comply with applicable legal requirements',
    ],
  },
  {
    title: '5. Organization-Managed Data',
    body: [
      'When ARA HumanSync is used by a business or organization, certain employee information may be provided and managed by that organization.',
      'The respective organization may control employee records, attendance data, leave information, tasks, and other workforce-related information available through the application.',
      'Users should contact their employer or organization regarding questions about organization-managed employee data.',
    ],
  },
  {
    title: '6. Data Sharing',
    body: [
      'We do not sell or rent users’ personal information.',
      'Information may be shared with trusted service providers or technology partners when necessary to operate, maintain, host, secure, or support ARA HumanSync.',
      'We may also disclose information where required by applicable law, legal process, or government authority.',
    ],
  },
  {
    title: '7. Data Security',
    body: [
      'We implement reasonable technical and organizational measures to protect personal information from unauthorized access, misuse, alteration, loss, or disclosure.',
      'However, no electronic storage or internet transmission method can be guaranteed to be completely secure.',
    ],
  },
  {
    title: '8. Data Retention',
    body: [
      'We retain personal information only for as long as reasonably necessary to provide ARA HumanSync services, meet organizational requirements, or comply with applicable legal obligations.',
      'Data retention may also depend on the policies and requirements of the organization using ARA HumanSync.',
    ],
  },
  {
    title: '9. Data Deletion',
    body: [
      'Users may request deletion of their personal information or account data, subject to applicable legal and organizational requirements.',
      'For organization-managed accounts, users may be required to contact their employer or organization administrator.',
      'For privacy or data deletion requests, please contact ARA Discover Technologies using the contact details provided below.',
    ],
  },
  {
    title: '10. Permissions',
    body: ['ARA HumanSync may request device permissions based on the features used, including:'],
    list: [
      'Location: For location-based attendance or workforce verification',
      'Camera: For profile images, document capture, or supported application features',
      'Photos/Media: For uploading profile images or authorized documents',
      'Notifications: For attendance, leave, task, approval, and organizational notifications',
    ],
    after: ['Permissions are used only to provide the relevant application functionality.'],
  },
  {
    title: '11. Children’s Privacy',
    body: [
      'ARA HumanSync is designed for businesses, organizations, and workforce management purposes. The application is not intended for children under the applicable minimum legal age.',
      'We do not knowingly collect personal information from children for general consumer use.',
    ],
  },
  {
    title: '12. Third-Party Services',
    body: [
      'ARA HumanSync may use third-party technology or infrastructure services for hosting, notifications, analytics, security, or application operations.',
      'The use of information by such service providers may be governed by their respective privacy policies and applicable agreements.',
    ],
  },
  {
    title: '13. Changes to This Privacy Policy',
    body: [
      'We may update this Privacy Policy from time to time to reflect changes in ARA HumanSync features, services, legal requirements, or privacy practices.',
      'Any updates will be published with a revised “Last Updated” date.',
    ],
  },
]

const ALL_SECTIONS = [...SECTIONS, { title: '14. Contact Us', standalone: true }]

function App() {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const ids = ALL_SECTIONS.map((section) => slugify(section.title))
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="policy-page">
      <section className="policy-hero">
        <div className="hero-inner">
          <h1>Privacy Policy</h1>
          <p className="updated">Last Updated 14&ndash;07&ndash;2026</p>
          <p className="lede">
            ARA Discover Technologies (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your
            privacy and is committed to protecting the personal information of users who access and use ARA
            HumanSync. This Privacy Policy explains how information is collected, used, stored, and protected when
            you use the ARA HumanSync mobile application and related services.
          </p>
        </div>
      </section>

      <div className="policy-shell">
        <nav className="policy-toc" aria-label="Table of contents">
          <span className="toc-label">On this page</span>
          <ol>
            {ALL_SECTIONS.map((section) => {
              const id = slugify(section.title)
              return (
                <li key={section.title}>
                  <a href={`#${id}`} className={id === activeId ? 'active' : undefined}>
                    {titleWithoutNumber(section.title)}
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <main className="policy-body">
          {SECTIONS.map((section, i) => (
            <section key={section.title} id={slugify(section.title)} className="policy-card">
              <span className="section-index">{String(i + 1).padStart(2, '0')}</span>
              <div className="section-content">
                <h2>{titleWithoutNumber(section.title)}</h2>
                {section.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.after && section.after.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}

          <section id="contact-us" className="policy-card contact-section">
            <span className="section-index">14</span>
            <div className="section-content">
              <h2>Contact Us</h2>
              <p>
                If you have any questions, privacy concerns, or data deletion requests regarding ARA HumanSync,
                please contact:
              </p>
              <address className="contact-card">
                <strong>ARA Discover Technologies</strong>
                <span>67A, Giri Rd, Srinivasapuram, Balaganapathy Nagar,</span>
                <span>Thanjavur, Tamil Nadu &ndash; 613009</span>
                <span>
                  Email: <a href="mailto:aradiscovertechnologies@gmail.com">aradiscovertechnologies@gmail.com</a>
                </span>
                <span>
                  Phone: <a href="tel:+918110015152">81100 15152</a>
                </span>
              </address>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function titleWithoutNumber(text) {
  return text.replace(/^\d+\.\s*/, '')
}

export default App
