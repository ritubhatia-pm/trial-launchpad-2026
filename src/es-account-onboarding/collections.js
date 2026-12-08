/**
 * ES Account Onboarding — ordered Launchpad collections.
 * Team management (staff) and Invite employees remain separate SCIM paths.
 */

export const COLLECTION_IDS = {
  TEAM: 'team-management',
  CHANNELS: 'employee-channels',
  ASSETS: 'assets-applications',
  CATALOG: 'request-catalog',
  WORKFLOWS: 'workflows-fulfillment',
  AI: 'ai-agents',
  INVITE: 'invite-employees',
};

export const STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETE: 'complete',
  OPTIONAL: 'optional',
  SKIPPED: 'skipped',
};

export const collections = [
  {
    id: COLLECTION_IDS.TEAM,
    order: 1,
    title: 'Team management',
    outcome: 'Your service team can sign in.',
    effort: '20–30 min',
    nextAction: 'Choose how to provision agents and admins',
    helper:
      'Set up the people who operate Zendesk — agents, admins, and service teams. This path is separate from inviting employee requesters.',
    tasks: [
      {
        id: 'team-choose-method',
        title: 'Choose SCIM or manual setup',
        helper: 'Pick how agents and admins will be provisioned.',
        required: true,
        flow: 'team-method',
      },
      {
        id: 'team-scim-connect',
        title: 'Connect SCIM for agents and admins',
        helper: 'Link your IdP and configure the staff SCIM app.',
        required: true,
        flow: 'team-scim',
        when: (ctx) => ctx.staffMethod === 'scim',
      },
      {
        id: 'team-manual-invite',
        title: 'Invite agents and admins manually',
        helper: 'Add staff by email and assign starter roles.',
        required: true,
        flow: 'team-manual',
        when: (ctx) => ctx.staffMethod === 'manual',
      },
      {
        id: 'team-map-attributes',
        title: 'Map staff attributes and groups',
        helper: 'Map roles, team membership, and routing attributes.',
        required: true,
        flow: 'team-map',
      },
      {
        id: 'team-sso',
        title: 'Configure staff SSO and test sign-in',
        helper: 'Confirm agents can authenticate with your IdP.',
        required: true,
        flow: 'team-sso',
      },
      {
        id: 'team-create-teams',
        title: 'Create or sync service teams',
        helper: 'Define IT, HR, Facilities, or other fulfillment teams.',
        required: true,
        flow: 'team-create',
      },
      {
        id: 'team-roles',
        title: 'Assign roles and permissions',
        helper: 'Set admin, agent, and light-agent access.',
        required: true,
        flow: 'team-roles',
      },
      {
        id: 'team-pilot',
        title: 'Test with a small staff group',
        helper: 'Validate sign-in and permissions with a pilot cohort.',
        required: true,
        flow: 'team-pilot',
      },
    ],
  },
  {
    id: COLLECTION_IDS.CHANNELS,
    order: 2,
    title: 'Employee channels',
    outcome: 'Employees can get help where they work.',
    effort: '15–25 min',
    nextAction: 'Configure Help Center and messaging channels',
    helper:
      'Choose where employees submit requests. Skip any channel that is not applicable.',
    tasks: [
      {
        id: 'channel-help-center',
        title: 'Configure Help Center',
        helper: 'Brand and publish the employee self-service portal.',
        required: true,
        flow: 'channel-help-center',
      },
      {
        id: 'channel-email',
        title: 'Connect employee support email',
        helper: 'Route inbound employee email into Employee Service.',
        required: false,
        optional: true,
        flow: 'channel-email',
      },
      {
        id: 'channel-slack',
        title: 'Connect Slack',
        helper: 'Let employees request help from Slack.',
        required: false,
        optional: true,
        flow: 'channel-slack',
      },
      {
        id: 'channel-teams',
        title: 'Connect Microsoft Teams',
        helper: 'Let employees request help from Teams.',
        required: false,
        optional: true,
        flow: 'channel-teams',
      },
      {
        id: 'channel-preview',
        title: 'Preview the employee experience',
        helper: 'See how requests appear across configured channels.',
        required: true,
        flow: 'channel-preview',
      },
    ],
  },
  {
    id: COLLECTION_IDS.ASSETS,
    order: 3,
    title: 'Assets and applications',
    outcome: 'Inventory is ready for request forms.',
    effort: '15–20 min',
    nextAction: 'Connect an asset or SaaS source',
    helper:
      'Import devices and SaaS apps so request forms can reference assigned inventory.',
    tasks: [
      {
        id: 'assets-connect',
        title: 'Connect asset and SaaS sources',
        helper: 'Link MDM, CMDB, or SaaS management tools.',
        required: true,
        flow: 'assets-connect',
      },
      {
        id: 'assets-sync',
        title: 'Import or sync inventory',
        helper: 'Pull devices, ownership, and application assignments.',
        required: true,
        flow: 'assets-sync',
      },
      {
        id: 'assets-validate',
        title: 'Review ownership and fields',
        helper: 'Validate mapped fields before forms depend on them.',
        required: true,
        flow: 'assets-validate',
      },
    ],
  },
  {
    id: COLLECTION_IDS.CATALOG,
    order: 4,
    title: 'Request catalog',
    outcome: 'Employees can submit the right requests.',
    effort: '20–30 min',
    nextAction: 'Create your first request types',
    helper:
      'Build request types and forms. Asset-dependent forms show a soft prerequisite — non-asset types stay unblocked.',
    tasks: [
      {
        id: 'catalog-create-types',
        title: 'Create request types and services',
        helper: 'Start with IT support, access, and equipment requests.',
        required: true,
        flow: 'catalog-create',
      },
      {
        id: 'catalog-forms',
        title: 'Configure forms and required fields',
        helper: 'Add instructions, visibility, and ownership.',
        required: true,
        flow: 'catalog-forms',
      },
      {
        id: 'catalog-asset-form',
        title: 'Configure an asset-related form',
        helper: 'Example: laptop replacement using assigned devices.',
        required: false,
        optional: true,
        flow: 'catalog-asset-form',
        softBlock: 'assets',
      },
    ],
  },
  {
    id: COLLECTION_IDS.WORKFLOWS,
    order: 5,
    title: 'Workflows and fulfillment',
    outcome: 'Requests route to the right owners.',
    effort: '15–25 min',
    nextAction: 'Choose a workflow template',
    helper:
      'Set routing, approvals, and escalations. Template clicks open the advanced action flow creator with a preloaded prompt.',
    tasks: [
      {
        id: 'workflow-templates',
        title: 'Start from a workflow template',
        helper: 'Use Troubleshoot an IT issue or Request a laptop replacement.',
        required: true,
        flow: 'workflow-templates',
      },
      {
        id: 'workflow-routing',
        title: 'Configure routing and approvals',
        helper: 'Set priorities, escalations, and handoffs.',
        required: true,
        flow: 'workflow-routing',
      },
      {
        id: 'workflow-test',
        title: 'Test a fulfillment path',
        helper: 'Run a sample request end to end.',
        required: true,
        flow: 'workflow-test',
      },
    ],
  },
  {
    id: COLLECTION_IDS.AI,
    order: 6,
    title: 'AI agents',
    outcome: 'AI can resolve common employee requests.',
    effort: '15–20 min',
    nextAction: 'Connect knowledge and configure your AI agent',
    helper:
      'If Slack or Teams is already connected, deployment skips channel setup.',
    tasks: [
      {
        id: 'ai-knowledge',
        title: 'Connect approved knowledge',
        helper: 'Link Help Center articles and approved sources.',
        required: true,
        flow: 'ai-knowledge',
      },
      {
        id: 'ai-configure',
        title: 'Configure your AI agent',
        helper: 'Set tone, topics, and escalation rules.',
        required: true,
        flow: 'ai-configure',
      },
      {
        id: 'ai-test',
        title: 'Test common and edge-case requests',
        helper: 'Validate answers before going live.',
        required: true,
        flow: 'ai-test',
      },
      {
        id: 'ai-deploy',
        title: 'Deploy to employee channels',
        helper: 'Publish to Slack, Teams, and email.',
        required: true,
        flow: 'ai-deploy',
      },
    ],
  },
  {
    id: COLLECTION_IDS.INVITE,
    order: 7,
    title: 'Invite employees and launch',
    outcome: 'Employees can submit requests.',
    effort: '15–25 min',
    nextAction: 'Choose how to provision employee requesters',
    helper:
      'Provision end users who submit requests. This is a separate SCIM path from Team management, even if you reuse the same IdP.',
    tasks: [
      {
        id: 'invite-method',
        title: 'Choose SCIM or another method for employees',
        helper: 'Keep employee requester provisioning separate from staff.',
        required: true,
        flow: 'invite-method',
      },
      {
        id: 'invite-scim',
        title: 'Configure employee SCIM',
        helper: 'May share the IdP connection, but uses a distinct app/path.',
        required: true,
        flow: 'invite-scim',
        when: (ctx) => ctx.employeeMethod === 'scim',
      },
      {
        id: 'invite-other',
        title: 'Import or invite employee requesters',
        helper: 'CSV import, directory sync, or email invites.',
        required: true,
        flow: 'invite-other',
        when: (ctx) => ctx.employeeMethod === 'other',
      },
      {
        id: 'invite-map',
        title: 'Map employee attributes',
        helper: 'Identity, visibility, department, and routing fields.',
        required: true,
        flow: 'invite-map',
      },
      {
        id: 'invite-signin',
        title: 'Configure employee sign-in',
        helper: 'SSO or Help Center authentication for requesters.',
        required: false,
        optional: true,
        flow: 'invite-signin',
      },
      {
        id: 'invite-pilot',
        title: 'Pilot with a small employee group',
        helper: 'Confirm channels and request options before broad rollout.',
        required: true,
        flow: 'invite-pilot',
      },
      {
        id: 'invite-launch',
        title: 'Expand rollout and communicate launch',
        helper: 'Share how employees get help and what is available.',
        required: true,
        flow: 'invite-launch',
      },
    ],
  },
];

export function visibleTasks(collection, ctx) {
  return collection.tasks.filter((task) => (task.when ? task.when(ctx) : true));
}

export function collectionStatus(collection, completed, skipped, ctx) {
  const tasks = visibleTasks(collection, ctx);
  if (!tasks.length) return STATUS.NOT_STARTED;

  const doneCount = tasks.filter(
    (t) => completed.has(t.id) || skipped.has(t.id),
  ).length;
  const required = tasks.filter((t) => t.required !== false && !t.optional);
  const requiredDone = required.every(
    (t) => completed.has(t.id) || skipped.has(t.id),
  );

  if (requiredDone && doneCount === tasks.length) return STATUS.COMPLETE;
  if (requiredDone) return STATUS.COMPLETE;
  if (doneCount > 0) return STATUS.IN_PROGRESS;
  if (tasks.every((t) => t.optional)) return STATUS.OPTIONAL;
  return STATUS.NOT_STARTED;
}

export function nextRecommendedTask(collection, completed, skipped, ctx) {
  const tasks = visibleTasks(collection, ctx);
  return (
    tasks.find((t) => !completed.has(t.id) && !skipped.has(t.id)) || null
  );
}

export function overallProgress(completed, skipped, ctx) {
  const all = collections.flatMap((c) => visibleTasks(c, ctx));
  const required = all.filter((t) => t.required !== false && !t.optional);
  const done = required.filter(
    (t) => completed.has(t.id) || skipped.has(t.id),
  ).length;
  return { done, total: required.length };
}
