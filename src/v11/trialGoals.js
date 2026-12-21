/**
 * Goal-based trial onboarding from the POC one-pager
 * "Goal based Recommendations for Trial Onboarding driven by Admin Copilot".
 * Step 5 is the "what's ready" line. Step 6 is the ordered next steps.
 */
export const TRIAL_GOALS = [
  {
    id: 'ai-support',
    label: 'Explore AI-powered support',
    readyTitle: 'Test your AI agent',
    readyBody:
      'We created an AI agent for your business. Try a sample conversation to see how it responds to customer questions.',
    cta: 'Test your AI agent',
    steps: [
      'Test your AI agent with a sample conversation.',
      'Review and update the Help Centre documents created from your website.',
      'Explore the Ticket workspace by responding to sample tickets and marking them as solved.',
      'Connect your support email to see a real ticket in the workspace.',
      'Invite your team members to explore the setup with you.',
    ],
  },
  {
    id: 'help-centre',
    label: 'Build a self-service Help Centre',
    readyTitle: 'Review your Help Centre drafts',
    readyBody:
      'We created draft Help Centre documents based on your business website. Review and update them so customers can find accurate answers to common questions.',
    cta: 'Review Help Centre drafts',
    steps: [
      'Review and update your Help Centre documents drafted from your website.',
      'Test your AI agent with a sample conversation to see how it can use your support content to answer customers.',
      'Explore the Ticket workspace: review the sample tickets, respond to them, and mark them as solved.',
      'Connect your support email to see a real ticket arrive in your workspace.',
      'Invite your team members to help review content and collaborate on support.',
    ],
  },
  {
    id: 'conversations',
    label: 'Manage support conversations in one place',
    readyTitle: 'Explore your Ticket workspace',
    readyBody:
      'We added sample tickets so you can try the workspace. Open a ticket, reply, and mark it as solved to see how conversations are managed.',
    cta: 'Explore sample tickets',
    steps: [
      'Work through the sample tickets in the Ticket workspace.',
      'Connect your support email to bring a real ticket into the workspace.',
      'Invite your team members to collaborate on conversations.',
      'Review your Help Centre drafts to see what customers could use for self-service.',
      'Test your AI agent with a sample conversation.',
    ],
  },
  {
    id: 'email',
    label: 'Connect my support email',
    readyTitle: 'Connect your support email',
    readyBody:
      'Connect your support address to see real customer conversations arrive in your Ticket workspace.',
    cta: 'Connect support email',
    steps: [
      'Connect your support email.',
      'Open a real ticket in the Ticket workspace, reply, and mark it as solved.',
      'Invite your team members to collaborate on incoming conversations.',
      'Review your Help Centre drafts.',
      'Test your AI agent with a sample conversation.',
    ],
  },
  {
    id: 'team',
    label: 'Set up my team for support',
    readyTitle: 'Invite your team members',
    readyBody:
      'Add teammates so you can explore the trial workspace and collaborate on support together.',
    cta: 'Invite your team',
    steps: [
      'Invite your team members.',
      'Explore the Ticket workspace together using the sample tickets.',
      'Connect your support email to see a real ticket arrive.',
      'Review and update your Help Centre drafts.',
      'Test your AI agent with a sample conversation.',
    ],
  },
  {
    id: 'exploring',
    label: "I'm still exploring",
    readyTitle: 'Take a quick tour of your trial setup',
    readyBody:
      'Your trial includes an AI agent, draft Help Centre documents, and a Ticket workspace with sample tickets. Try whichever area interests you first.',
    cta: 'See your trial setup',
    steps: [
      'Test your AI agent with a sample conversation.',
      'Review your Help Centre drafts.',
      'Explore the Ticket workspace using sample tickets.',
      'Connect your support email to see a real ticket arrive.',
      'Invite your team members to explore with you.',
    ],
  },
];

export function getTrialGoal(id) {
  return TRIAL_GOALS.find((goal) => goal.id === id) || null;
}
