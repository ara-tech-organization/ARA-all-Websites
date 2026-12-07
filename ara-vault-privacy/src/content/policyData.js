// Structured content for the ARA Vault Privacy Policy.
// Kept as data (not hard-coded JSX) so the page is easy to update later.

export const meta = {
  lastUpdated: '23 September 2026',
  company: 'ARA Discover Technologies',
  product: 'ARA Vault',
}

export const sections = [
  {
    id: 'information-we-collect',
    number: '01',
    title: 'Information we collect',
    intro:
      'We collect information that is necessary to provide, secure, maintain, and improve ARA Vault.',
    subsections: [
      {
        heading: 'Account information',
        body: 'When you create an ARA Vault account or workspace, we may collect:',
        list: [
          'Name',
          'Username',
          'Email address',
          'Phone number, where provided',
          'Company or organisation name',
          'Account credentials',
          'Authentication and security information',
          'Workspace and team information',
        ],
      },
      {
        heading: 'Information you store in ARA Vault',
        body: 'ARA Vault is designed to let teams securely store information such as:',
        list: [
          'Logins and passwords',
          'API keys and licence keys',
          'Server access information',
          'Bank details',
          'Wi‑Fi passwords',
          'SSH keys and database credentials',
          'SSL certificates and domain information',
          'Social media credentials',
          'Subscription information',
          '2FA recovery codes',
          'Secure notes, documents, and files',
        ],
        callout:
          'ARA Vault is built around browser‑side encryption. Information encrypted before it leaves your browser is not intended to be readable by ARA Vault personnel.',
      },
      {
        heading: 'Documents and files',
        body: 'You may upload documents such as contracts, invoices, IDs, certificates, recovery kits, and other supported files. Uploaded files may contain personal or confidential information, and you are responsible for ensuring you have the authority to upload and share it.',
      },
      {
        heading: 'Contact information',
        body: 'If you contact us through our website, we may collect your full name, work email, phone number, company name, team size, reason for contacting us, and any message or information you choose to share.',
        warning:
          'Never send passwords, API keys, credentials, recovery codes, or other secrets through our contact form.',
      },
      {
        heading: 'Technical information',
        body: 'When you access our website or service, we may automatically collect technical information such as:',
        list: [
          'IP address',
          'Browser type and device information',
          'Operating system and application version',
          'Log‑in information',
          'Date and time of access',
          'Security and authentication events',
          'Service usage information',
        ],
      },
    ],
  },
  {
    id: 'how-we-use-information',
    number: '02',
    title: 'How we use information',
    intro: 'We may use information to:',
    list: [
      'Create and manage your account',
      'Provide ARA Vault services',
      'Authenticate users and provide two‑factor authentication',
      'Manage workspaces, teams, roles, and permissions',
      'Provide customer support',
      'Process subscriptions and payments',
      'Maintain service security',
      'Detect and prevent abuse or unauthorised access',
      'Maintain activity and security logs',
      'Respond to enquiries and communicate important service information',
      'Improve reliability and performance',
      'Comply with applicable legal obligations',
    ],
    callout: 'We will not use your stored vault contents for unrelated purposes.',
  },
  {
    id: 'encryption',
    number: '03',
    title: 'Encryption and zero‑knowledge architecture',
    body: [
      'ARA Vault is designed so that sensitive information is encrypted in your browser before it is transmitted to our servers. Your password is used to derive encryption keys within your browser, and ARA Vault is built so that service operators cannot simply access the encrypted contents of your vaults.',
      'However, no technology can guarantee absolute security. You remain responsible for protecting your account credentials, authentication devices, backup codes, and any vault passwords provided to you.',
    ],
  },
  {
    id: 'information-access',
    number: '04',
    title: 'Information we can and cannot access',
    body: [
      'Depending on the service functionality, certain information may need to remain readable to operate the service, including:',
    ],
    list: [
      'Username and email address',
      'Role and account information',
      'Workspace membership',
      'Service configuration',
      'Security and authentication information',
    ],
    callout:
      'Sensitive vault contents are designed to remain encrypted. The exact technical information available to the service may change as the product evolves.',
  },
  {
    id: 'sharing-of-information',
    number: '05',
    title: 'Sharing of information',
    intro: 'We do not sell your personal information. We may share information where reasonably necessary with:',
    subsections: [
      {
        heading: 'Service providers',
        body: 'Trusted third‑party providers that support hosting, infrastructure, authentication, payment processing, email delivery, customer support, security, analytics, and other services necessary to operate ARA Vault. These providers may process information only as needed to provide their services to us.',
      },
      {
        heading: 'Legal requirements',
        body: 'We may disclose information where required by applicable law, legal process, court order, or a valid governmental request.',
      },
      {
        heading: 'Business transfers',
        body: 'If ARA Vault or relevant business assets are involved in a merger, acquisition, restructuring, financing, or sale, information may be transferred as part of that transaction, subject to applicable law.',
      },
    ],
  },
  {
    id: 'team-workspace-data',
    number: '06',
    title: 'Team and workspace data',
    body: [
      'ARA Vault allows workspace administrators and authorised users to manage teams, users, roles, permissions, vault access, credential sharing, documents, and activity logs.',
      'Workspace administrators may have administrative access to certain account and workspace information according to the permissions available in their workspace. The access any user receives to vaults and credentials depends on the permissions assigned to that user.',
    ],
  },
  {
    id: 'activity-logs',
    number: '07',
    title: 'Activity logs',
    body: ['ARA Vault records certain actions performed within the service. Activity logs may include information about:'],
    list: [
      'Account activity',
      'Credential activity',
      'Sharing activity',
      'Permission changes',
      'Administrative actions',
      'Other security‑relevant events',
    ],
    callout: 'Activity logs may be used for security, auditing, troubleshooting, and workspace administration.',
  },
  {
    id: 'data-retention',
    number: '08',
    title: 'Data retention',
    intro: 'We retain information for as long as reasonably necessary to:',
    list: [
      'Provide the service and maintain your account',
      'Meet contractual obligations',
      'Maintain security',
      'Resolve disputes',
      'Comply with legal requirements',
    ],
    callout:
      'When information is no longer required, it may be deleted or securely disposed of in accordance with our retention practices and legal obligations.',
  },
  {
    id: 'your-rights',
    number: '09',
    title: 'Your rights',
    intro: 'Depending on applicable law, you may have rights relating to your personal data, including the right to:',
    list: [
      'Request access to your personal information',
      'Request correction of inaccurate information',
      'Request deletion where applicable',
      'Withdraw consent where processing is based on consent',
      'Raise concerns regarding processing',
      'Submit a complaint through applicable mechanisms',
    ],
    body: [
      'Requests may be submitted using the contact details at the end of this policy. The Digital Personal Data Protection Rules, 2025 contemplate clear notices and mechanisms for individuals to exercise applicable rights and withdraw consent.',
    ],
  },
  {
    id: 'cookies',
    number: '10',
    title: 'Cookies and similar technologies',
    intro: 'Our website may use cookies or similar technologies to:',
    list: [
      'Keep the website functioning and maintain sessions',
      'Understand website usage',
      'Improve performance',
      'Remember relevant preferences',
      'Support security',
    ],
    body: [
      'You may be able to control cookies through your browser settings. Where required by applicable law, we will provide appropriate choices regarding cookies and similar technologies.',
    ],
  },
  {
    id: 'security',
    number: '11',
    title: 'Security',
    intro:
      'We use technical and organisational measures designed to protect information against unauthorised access, alteration, disclosure, or destruction, which may include:',
    list: [
      'Browser‑side encryption',
      'Authentication controls and two‑factor authentication',
      'Access controls',
      'Activity logging and security monitoring',
      'Infrastructure security measures',
    ],
    callout: 'No internet service or electronic storage system can be guaranteed to be completely secure.',
  },
  {
    id: 'password-security',
    number: '12',
    title: 'Passwords and account security',
    intro: 'You are responsible for:',
    list: [
      'Keeping your account password confidential',
      'Protecting your authentication device',
      'Protecting backup codes and vault passwords',
      'Using appropriate security practices',
      'Immediately notifying us of suspected unauthorised access',
    ],
    callout: 'ARA Vault personnel will never ask you to send passwords or secret credentials through email or a contact form.',
  },
  {
    id: 'childrens-privacy',
    number: '13',
    title: "Children's privacy",
    body: [
      'ARA Vault is intended for business and professional use. We do not knowingly collect personal information from children where such collection is prohibited by applicable law.',
      'If you believe a child has provided personal information to us in violation of applicable requirements, please contact us.',
    ],
  },
  {
    id: 'international-processing',
    number: '14',
    title: 'International data processing',
    body: [
      'Depending on the infrastructure and service providers used to operate ARA Vault, information may be processed or stored in locations outside your state or country. Where applicable, such processing will be carried out in accordance with applicable legal requirements.',
    ],
  },
  {
    id: 'policy-changes',
    number: '15',
    title: 'Changes to this privacy policy',
    body: [
      'We may update this Privacy Policy from time to time. When we make material changes, we may update the "Last updated" date and provide additional notice where required. We encourage you to periodically review this Privacy Policy.',
    ],
  },
  {
    id: 'contact-us',
    number: '16',
    title: 'Contact us',
    isContact: true,
    company: 'ARA Discover Technologies',
    address: '67A, Giri Road, Srinivasapuram, Balaganapathy Nagar, Thanjavur, Tamil Nadu 613009',
    phone: '+91 81100 15152',
    email: 'aradiscovertechnologies@gmail.com',
    website: 'aravault.discovertechnologies.co',
  },
]
