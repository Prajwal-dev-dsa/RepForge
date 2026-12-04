export const LEGAL_POLICIES = [
  {
    id: 'privacy-policy',
    path: '/privacy-policy',
    title: 'Privacy Policy',
    lastUpdated: 'Placeholder Draft — Pending Legal Review',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'RepForge collects account details you provide during registration (such as full name, email address, and optional phone number), membership records, and payment reference identifiers returned by Razorpay. We never collect or store card numbers, CVV codes, or UPI PINs on RepForge servers.',
      },
      {
        heading: '2. How We Use Your Data',
        body: 'Your information is used strictly to authenticate your account, verify membership payments, calculate membership validity dates, provide self-service dashboard access, and respond to contact inquiries.',
      },
      {
        heading: '3. Data Security & Retention',
        body: 'Passwords are hashed with bcrypt, sessions use secure HttpOnly cookies, and financial records are preserved for reconciliation and statutory compliance. This document is a development placeholder and must be reviewed by legal counsel prior to public launch.',
      },
    ],
  },
  {
    id: 'terms',
    path: '/terms',
    title: 'Terms & Conditions',
    lastUpdated: 'Placeholder Draft — Pending Legal Review',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By creating a RepForge account or purchasing a membership plan, you agree to abide by club facility rules, safety guidelines, and these Terms & Conditions.',
      },
      {
        heading: '2. Account Responsibility',
        body: 'Memberships are personal and non-transferable. You are responsible for maintaining the confidentiality of your account credentials and reporting unauthorized access promptly.',
      },
      {
        heading: '3. Facility Conduct & Safety',
        body: 'Members must use equipment responsibly, wear appropriate athletic footwear, and follow coach instructions in specialized training zones. RepForge reserves the right to suspend accounts for unsafe or abusive conduct.',
      },
    ],
  },
  {
    id: 'membership-policy',
    path: '/membership-policy',
    title: 'Membership Policy',
    lastUpdated: 'Placeholder Draft — Pending Business Confirmation',
    sections: [
      {
        heading: '1. Activation & Validity',
        body: 'Memberships are activated only after server-side verification of a successful one-time payment via Razorpay. Validity is calculated using calendar-month arithmetic in the Asia/Kolkata business timezone.',
      },
      {
        heading: '2. Early Renewals',
        body: 'If you purchase a new membership while an active membership is still running, the new term is scheduled to start automatically when your current active term expires—ensuring zero loss of remaining days.',
      },
      {
        heading: '3. Plan Pricing Changes',
        body: 'Published plan prices are subject to change by gym administration. Any price update applies exclusively to future purchases and does not alter previously verified memberships.',
      },
    ],
  },
  {
    id: 'refund-policy',
    path: '/refund-policy',
    title: 'Refund & Cancellation Policy',
    lastUpdated: 'Placeholder Draft — Pending Business Confirmation',
    sections: [
      {
        heading: '1. One-Time Payments',
        body: 'RepForge MVP memberships are billed as one-time payments (1, 6, or 12 months) with no automatic recurring charges or hidden autopay.',
      },
      {
        heading: '2. Refund Eligibility & Review',
        body: 'Refund requests for duplicate charges or verified technical errors are reviewed manually by gym administration. Approved refunds are processed back to the original payment method through Razorpay.',
      },
      {
        heading: '3. How to Request Support',
        body: 'For billing discrepancies or refund inquiries, contact our support team via the Contact page with your Transaction ID and registered email address.',
      },
    ],
  },
];
