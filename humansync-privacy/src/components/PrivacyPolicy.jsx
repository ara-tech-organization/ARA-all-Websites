import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  {
    id: "about",
    num: "01",
    title: "About Demo HumanSync",
    blocks: [
      {
        type: "p",
        text: "Demo HumanSync is a Human Resource and Workforce Management application developed and operated by ARA Discover Technologies.",
      },
      {
        type: "p",
        text: "The application is designed to help businesses and organizations manage employees, attendance, leave, tasks, approvals, and other workforce-related operations.",
      },
      {
        type: "p",
        text: "Organizations may subscribe to or use Demo HumanSync to manage their employees and organizational activities.",
      },
    ],
  },
  {
    id: "information-we-collect",
    num: "02",
    title: "Information We Collect",
    blocks: [
      {
        type: "p",
        text: "Depending on the features used and the organization using Demo HumanSync, we may collect information such as:",
      },
      {
        type: "ul",
        items: [
          "Name and employee details",
          "Email address and mobile number",
          "Employee ID and designation",
          "Department and organizational information",
          "Attendance and working-hour records",
          "Leave requests and leave records",
          "Task and work-related information",
          "Approval and workflow information",
          "Profile information",
          "Device and application information",
          "Login and account-related information",
        ],
      },
      {
        type: "p",
        text: "We collect only the information reasonably required to provide and improve Demo HumanSync services.",
      },
    ],
  },
  {
    id: "attendance-location",
    num: "03",
    title: "Attendance and Location Information",
    blocks: [
      {
        type: "p",
        text: "Demo HumanSync may collect location information when location-based attendance or other workforce management features are enabled by the user's organization.",
      },
      {
        type: "p",
        text: "Location information may be used to verify attendance, workplace location, or other authorized organizational activities.",
      },
      {
        type: "p",
        text: "Location access is subject to device permissions and applicable application features.",
      },
    ],
  },
  {
    id: "how-we-use",
    num: "04",
    title: "How We Use Your Information",
    blocks: [
      { type: "p", text: "We may use collected information to:" },
      {
        type: "ul",
        items: [
          "Create and manage user accounts",
          "Provide employee and workforce management services",
          "Record and manage attendance",
          "Process leave requests and approvals",
          "Manage tasks and organizational workflows",
          "Provide application features and services",
          "Maintain application security",
          "Provide customer and technical support",
          "Improve application performance and user experience",
          "Prevent unauthorized access or misuse",
          "Comply with applicable legal requirements",
        ],
      },
    ],
  },
  {
    id: "organization-managed",
    num: "05",
    title: "Organization-Managed Data",
    blocks: [
      {
        type: "p",
        text: "When Demo HumanSync is used by a business or organization, certain employee information may be provided and managed by that organization.",
      },
      {
        type: "p",
        text: "The respective organization may control employee records, attendance data, leave information, tasks, and other workforce-related information available through the application.",
      },
      {
        type: "p",
        text: "Users should contact their employer or organization regarding questions about organization-managed employee data.",
      },
    ],
  },
  {
    id: "data-sharing",
    num: "06",
    title: "Data Sharing",
    blocks: [
      { type: "p", text: "We do not sell or rent users' personal information." },
      {
        type: "p",
        text: "Information may be shared with trusted service providers or technology partners when necessary to operate, maintain, host, secure, or support Demo HumanSync.",
      },
      {
        type: "p",
        text: "We may also disclose information where required by applicable law, legal process, or government authority.",
      },
    ],
  },
  {
    id: "data-security",
    num: "07",
    title: "Data Security",
    blocks: [
      {
        type: "p",
        text: "We implement reasonable technical and organizational measures to protect personal information from unauthorized access, misuse, alteration, loss, or disclosure.",
      },
      {
        type: "p",
        text: "However, no electronic storage or internet transmission method can be guaranteed to be completely secure.",
      },
    ],
  },
  {
    id: "data-retention",
    num: "08",
    title: "Data Retention",
    blocks: [
      {
        type: "p",
        text: "We retain personal information only for as long as reasonably necessary to provide Demo HumanSync services, meet organizational requirements, or comply with applicable legal obligations.",
      },
      {
        type: "p",
        text: "Data retention may also depend on the policies and requirements of the organization using Demo HumanSync.",
      },
    ],
  },
  {
    id: "data-deletion",
    num: "09",
    title: "Data Deletion",
    blocks: [
      {
        type: "p",
        text: "Users may request deletion of their personal information or account data, subject to applicable legal and organizational requirements.",
      },
      {
        type: "p",
        text: "For organization-managed accounts, users may be required to contact their employer or organization administrator.",
      },
      {
        type: "p",
        text: "For privacy or data deletion requests, please contact ARA Discover Technologies using the contact details below.",
      },
    ],
  },
  {
    id: "permissions",
    num: "10",
    title: "Permissions",
    blocks: [
      {
        type: "p",
        text: "Demo HumanSync may request device permissions based on the features used, including:",
      },
      {
        type: "ul",
        items: [
          "Location: for location-based attendance or workforce verification",
          "Camera: for profile images, document capture, or supported application features",
          "Photos/Media: for uploading profile images or authorized documents",
          "Notifications: for attendance, leave, task, approval, and organizational notifications",
        ],
      },
      {
        type: "p",
        text: "Permissions are used only to provide the relevant application functionality.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    num: "11",
    title: "Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "Demo HumanSync is designed for businesses, organizations, and workforce management purposes. The application is not intended for children under the applicable minimum legal age.",
      },
      {
        type: "p",
        text: "We do not knowingly collect personal information from children for general consumer use.",
      },
    ],
  },
  {
    id: "third-party",
    num: "12",
    title: "Third-Party Services",
    blocks: [
      {
        type: "p",
        text: "Demo HumanSync may use third-party technology or infrastructure services for hosting, notifications, analytics, security, or application operations.",
      },
      {
        type: "p",
        text: "The use of information by such service providers may be governed by their respective privacy policies and applicable agreements.",
      },
    ],
  },
  {
    id: "changes",
    num: "13",
    title: "Changes to This Privacy Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this Privacy Policy from time to time to reflect changes in Demo HumanSync features, services, legal requirements, or privacy practices.",
      },
      {
        type: "p",
        text: 'Any updates will be published with a revised "Last Updated" date.',
      },
    ],
  },
  {
    id: "contact",
    num: "14",
    title: "Contact Us",
    blocks: [
      {
        type: "p",
        text: "If you have any questions, privacy concerns, or data deletion requests regarding Demo HumanSync, please contact:",
      },
    ],
  },
];

function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

function NavList({ activeId, onSelect }) {
  return (
    <ol className="space-y-1">
      {SECTIONS.map((section) => {
        const isActive = section.id === activeId;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={() => onSelect?.(section.id)}
              className={`group flex items-baseline gap-3 border-l-2 py-1.5 pl-4 text-[13.5px] leading-snug transition-colors ${
                isActive
                  ? "border-accent text-ink"
                  : "border-transparent text-body hover:border-line hover:text-ink"
              }`}
            >
              <span
                className={`font-sans text-xs tabular-nums ${
                  isActive ? "text-accent" : "text-body/60"
                }`}
              >
                {section.num}
              </span>
              <span>{section.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export default function PrivacyPolicy() {
  const ids = useRef(SECTIONS.map((s) => s.id)).current;
  const activeId = useScrollSpy(ids);

  return (
    <div className="min-h-screen bg-paper text-body">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-serif text-lg text-ink">
            Demo HumanSync
          </a>
          <span className="hidden font-sans text-sm text-body/70 sm:inline">
            Privacy Policy
          </span>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <div className="max-w-prose border-b border-line py-16">
          <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 font-sans text-sm text-body/70">
            Last updated 23 September 2026
          </p>
          <p className="mt-6 text-[17px] leading-relaxed">
            ARA Discover Technologies ("we," "our," or "us") respects your
            privacy and is committed to protecting the personal information of
            users who access and use Demo HumanSync. This policy explains how
            information is collected, used, stored, and protected when you
            use the Demo HumanSync mobile application and related services.
          </p>
        </div>

        {/* Mobile TOC */}
        <details className="my-6 rounded border border-line bg-panel/60 px-4 py-3 lg:hidden">
          <summary className="cursor-pointer font-sans text-sm font-medium text-ink">
            Jump to a section
          </summary>
          <nav className="mt-3">
            <NavList activeId={activeId} />
          </nav>
        </details>

        {/* Body */}
        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-[220px_1fr]">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24">
              <p className="mb-4 font-sans text-xs font-medium uppercase tracking-wide text-body/50">
                On this page
              </p>
              <NavList activeId={activeId} />
            </nav>
          </aside>

          {/* Content */}
          <main className="max-w-prose">
            {SECTIONS.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 ${
                  index === 0 ? "" : "mt-14 border-t border-line pt-14"
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-sm tabular-nums text-accent">
                    {section.num}
                  </span>
                  <h2 className="font-serif text-2xl text-ink">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-4 text-[16px] leading-relaxed">
                  {section.blocks.map((block, i) =>
                    block.type === "p" ? (
                      <p key={i}>{block.text}</p>
                    ) : (
                      <ul key={i} className="space-y-2 pl-1">
                        {block.items.map((item, j) => (
                          <li key={j} className="flex gap-3">
                            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>

                {section.id === "contact" && (
                  <div className="mt-6 border border-line bg-panel px-6 py-6">
                    <p className="font-serif text-lg text-ink">
                      ARA Discover Technologies
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed">
                      67A, Giri Rd, Srinivasapuram, Balaganapathy Nagar,
                      <br />
                      Thanjavur, Tamil Nadu – 613009
                    </p>
                    <p className="mt-4 text-[15px]">
                      Email:{" "}
                      <a
                        href="mailto:aradiscovertechnologies@gmail.com"
                        className="text-accent underline underline-offset-2"
                      >
                        aradiscovertechnologies@gmail.com
                      </a>
                    </p>
                    <p className="mt-1 text-[15px]">
                      Phone:{" "}
                      <a
                        href="tel:+918110015152"
                        className="text-accent underline underline-offset-2"
                      >
                        81100 15152
                      </a>
                    </p>
                  </div>
                )}
              </section>
            ))}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="font-sans text-xs text-body/60">
            © 2026 ARA Discover Technologies. Demo HumanSync.
          </p>
        </div>
      </footer>
    </div>
  );
}
