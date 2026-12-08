/** Multi-step connector content — Zendesk-native patterns (provider → auth → test → map → sync). */

export const IDP_PROVIDERS = [
  {
    id: 'okta',
    title: 'Okta',
    desc: 'SCIM 2.0 + SAML / OIDC for staff or employees',
  },
  {
    id: 'entra',
    title: 'Microsoft Entra ID',
    desc: 'Enterprise apps, SCIM provisioning, SSO',
  },
  {
    id: 'google',
    title: 'Google Workspace',
    desc: 'Directory sync and SSO for Google orgs',
  },
  {
    id: 'onelogin',
    title: 'OneLogin',
    desc: 'SCIM app and SAML SSO',
  },
  {
    id: 'other',
    title: 'Other IdP',
    desc: 'Generic SCIM endpoint and metadata upload',
  },
]

export const STAFF_ATTR_MAP = [
  { source: 'department', target: 'Team' },
  { source: 'title', target: 'Role hint' },
  { source: 'groups', target: 'Zendesk groups' },
  { source: 'manager', target: 'Approver' },
]

export const EMPLOYEE_ATTR_MAP = [
  { source: 'employeeNumber', target: 'Employee ID' },
  { source: 'department', target: 'Department' },
  { source: 'location', target: 'Office / region' },
  { source: 'costCenter', target: 'Routing attribute' },
]

export const CHANNEL_PROVIDERS = {
  slack: {
    title: 'Slack',
    steps: ['workspace', 'permissions', 'routing', 'test'],
  },
  teams: {
    title: 'Microsoft Teams',
    steps: ['tenant', 'permissions', 'routing', 'test'],
  },
  email: {
    title: 'Email',
    steps: ['address', 'forwarding', 'test'],
  },
}

export const ASSET_SOURCES = [
  {
    id: 'intune',
    title: 'Microsoft Intune',
    desc: 'Managed devices and ownership',
  },
  {
    id: 'jamf',
    title: 'Jamf',
    desc: 'Apple device inventory',
  },
  {
    id: 'servicenow',
    title: 'CMDB / ServiceNow',
    desc: 'Configuration items and owners',
  },
  {
    id: 'saas',
    title: 'SaaS catalog',
    desc: 'Application assignments and licenses',
  },
  {
    id: 'csv',
    title: 'CSV import',
    desc: 'One-time inventory upload',
  },
]

export const ASSET_FIELD_MAP = [
  { source: 'serialNumber', target: 'Asset ID' },
  { source: 'assignedUser', target: 'Employee' },
  { source: 'model', target: 'Product model' },
  { source: 'status', target: 'Lifecycle status' },
]

export const SAMPLE_ASSETS = [
  { id: 'MBP-14-8821', owner: 'A. Chen', model: 'MacBook Pro 14"' },
  { id: 'XPS-15-4410', owner: 'J. Patel', model: 'Dell XPS 15' },
  { id: 'IPAD-9-1022', owner: 'M. Ortiz', model: 'iPad 9th gen' },
]
