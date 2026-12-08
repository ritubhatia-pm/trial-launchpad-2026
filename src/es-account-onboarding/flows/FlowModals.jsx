import { useState } from 'react'
import styled from 'styled-components'
import {
  WalkthroughShell,
  ChoiceGrid,
  ChoiceCard,
  ChoiceTitle,
  ChoiceDesc,
  FieldStack,
  FieldBlock,
  TextInput,
  TextSelect,
  HelperText,
  Notice,
  MapTable,
  MapRow,
  SoftTag,
  PreviewPane,
  Checklist,
  CheckItem,
} from '../WalkthroughShell'
import { ActionFlowCreator } from './ActionFlowCreator'
import {
  IDP_PROVIDERS,
  STAFF_ATTR_MAP,
  EMPLOYEE_ATTR_MAP,
  ASSET_SOURCES,
  ASSET_FIELD_MAP,
  SAMPLE_ASSETS,
} from './flowContent'
import { flora } from '../tokens'

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const ChannelPreview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const Bubble = styled.div`
  align-self: ${({ $from }) => ($from === 'user' ? 'flex-end' : 'flex-start')};
  max-width: 85%;
  padding: 10px 12px;
  border-radius: 12px;
  background: ${({ $from }) => ($from === 'user' ? flora.blue100 : flora.white)};
  border: 1px solid ${flora.cardBorder};
  font-size: 13px;
  line-height: 18px;
  color: ${flora.defaultFg};
`

function completeAndClose(closeComplete, onCompleteTask, extras) {
  onCompleteTask?.(extras)
  closeComplete()
}

/** Shared IdP connector: provider → auth → test → done extras */
function IdpConnectorSteps({
  audience, // 'staff' | 'employees'
  step,
  provider,
  setProvider,
  tenant,
  setTenant,
  tested,
  setTested,
}) {
  if (step === 0) {
    return (
      <>
        <HelperText style={{ marginBottom: 12 }}>
          {audience === 'staff'
            ? 'Connect the identity provider used for agents and admins. Employee requesters use a separate path later.'
            : 'Configure employee requester provisioning. You can reuse the same IdP, but this stays a distinct SCIM app/path from Team management.'}
        </HelperText>
        <ChoiceGrid>
          {IDP_PROVIDERS.map((p) => (
            <ChoiceCard
              key={p.id}
              type="button"
              $selected={provider === p.id}
              onClick={() => setProvider(p.id)}
            >
              <ChoiceTitle>{p.title}</ChoiceTitle>
              <ChoiceDesc>{p.desc}</ChoiceDesc>
            </ChoiceCard>
          ))}
        </ChoiceGrid>
      </>
    )
  }

  if (step === 1) {
    return (
      <FieldStack>
        <Notice>
          Zendesk creates a dedicated{' '}
          <strong>{audience === 'staff' ? 'staff' : 'employee requester'}</strong> SCIM
          application so roles and rollout timing stay separate.
        </Notice>
        <FieldBlock>
          Tenant / domain
          <TextInput
            value={tenant}
            onChange={(e) => setTenant(e.target.value)}
            placeholder="acme.okta.com or contoso.onmicrosoft.com"
          />
        </FieldBlock>
        <FieldBlock>
          Authentication
          <TextSelect defaultValue="oauth">
            <option value="oauth">OAuth / admin consent</option>
            <option value="token">SCIM bearer token</option>
            <option value="metadata">SAML metadata URL</option>
          </TextSelect>
        </FieldBlock>
        <HelperText>
          Prototype stub: no live IdP call. Continue to simulate a successful connection test.
        </HelperText>
      </FieldStack>
    )
  }

  return (
    <FieldStack>
      <Notice $tone={tested ? 'success' : 'warning'}>
        {tested
          ? `Connection verified for ${provider || 'IdP'}. SCIM base URL and SSO endpoints are ready to map.`
          : 'Run a connection test before mapping attributes.'}
      </Notice>
      <Checklist>
        <CheckItem>✓ Discover SCIM service provider config</CheckItem>
        <CheckItem>✓ Validate SSO redirect / ACS</CheckItem>
        <CheckItem>
          {audience === 'staff'
            ? '○ Scope sync to agents & admins groups'
            : '○ Scope sync to employee requester population'}
        </CheckItem>
      </Checklist>
      {!tested && (
        <HelperText>
          Use Continue to run the test. Soft failures can be retried without leaving the flow.
        </HelperText>
      )}
    </FieldStack>
  )
}

function AttributeMapper({ rows, audience }) {
  return (
    <FieldStack>
      <HelperText>
        Map {audience} directory attributes to Zendesk fields used for identity, visibility, and
        routing.
      </HelperText>
      <MapTable>
        <MapRow>
          <SoftTag>IdP attribute</SoftTag>
          <span />
          <SoftTag>Zendesk field</SoftTag>
        </MapRow>
        {rows.map((row) => (
          <MapRow key={row.source}>
            <span>{row.source}</span>
            <span aria-hidden="true">→</span>
            <TextSelect defaultValue={row.target}>
              <option>{row.target}</option>
              <option>Custom field…</option>
              <option>Do not sync</option>
            </TextSelect>
          </MapRow>
        ))}
      </MapTable>
    </FieldStack>
  )
}

export function FlowModal({
  flowId,
  context,
  onClose,
  onCompleteTask,
  onOpenActionFlow,
}) {
  const [step, setStep] = useState(0)
  const [provider, setProvider] = useState(context.staffIdp || 'okta')
  const [employeeProvider, setEmployeeProvider] = useState(context.employeeIdp || 'okta')
  const [tenant, setTenant] = useState('acme.okta.com')
  const [tested, setTested] = useState(false)
  const [method, setMethod] = useState(null)
  const [assetSource, setAssetSource] = useState('intune')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [showActionFlow, setShowActionFlow] = useState(false)
  const [pilotSize, setPilotSize] = useState('25')

  const channelsConfigured =
    context.channels?.slack || context.channels?.teams || context.channels?.email

  const go = (closeComplete, extras) => completeAndClose(closeComplete, onCompleteTask, extras)

  // —— Team: choose method ——
  if (flowId === 'team-method') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="How will agents and admins get access?"
        subtitle="Choose SCIM for automated staff provisioning, or invite people manually. Employee requesters are configured later in Invite employees."
        step={0}
        stepCount={1}
        onClose={onClose}
        primaryLabel="Continue"
        primaryDisabled={!method}
        onPrimary={(done) =>
          go(done, { staffMethod: method, markComplete: true })
        }
      >
        <ChoiceGrid>
          <ChoiceCard type="button" $selected={method === 'scim'} onClick={() => setMethod('scim')}>
            <ChoiceTitle>SCIM provisioning</ChoiceTitle>
            <ChoiceDesc>Sync agents and admins from your IdP with group-based roles.</ChoiceDesc>
          </ChoiceCard>
          <ChoiceCard
            type="button"
            $selected={method === 'manual'}
            onClick={() => setMethod('manual')}
          >
            <ChoiceTitle>Manual invites</ChoiceTitle>
            <ChoiceDesc>Email invites and role assignment for a smaller staff team.</ChoiceDesc>
          </ChoiceCard>
        </ChoiceGrid>
      </WalkthroughShell>
    )
  }

  // —— Team SCIM ——
  if (flowId === 'team-scim') {
    const stepCount = 3
    return (
      <WalkthroughShell
        eyebrow="Team management · Staff SCIM"
        title={
          step === 0
            ? 'Choose your staff identity provider'
            : step === 1
              ? 'Connect staff SCIM'
              : 'Test the staff connection'
        }
        subtitle="This connector is for agents and admins only."
        step={step}
        stepCount={stepCount}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        primaryLabel={step === 2 && !tested ? 'Test connection' : step === 2 ? 'Save' : 'Continue'}
        primaryDisabled={step === 0 && !provider}
        onPrimary={(done) => {
          if (step < 2) {
            setStep((s) => s + 1)
            return
          }
          if (!tested) {
            setTested(true)
            return
          }
          go(done, { staffIdp: provider, staffIdpConnected: true, markComplete: true })
        }}
      >
        <IdpConnectorSteps
          audience="staff"
          step={step}
          provider={provider}
          setProvider={setProvider}
          tenant={tenant}
          setTenant={setTenant}
          tested={tested}
          setTested={setTested}
        />
      </WalkthroughShell>
    )
  }

  if (flowId === 'team-manual') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="Invite agents and admins"
        subtitle="Add staff by email. You can switch to SCIM later without redoing roles."
        onClose={onClose}
        primaryLabel="Send invites"
        onPrimary={(done) => go(done, { staffMethod: 'manual', markComplete: true })}
      >
        <FieldStack>
          <FieldBlock>
            Email addresses
            <TextInput defaultValue="agent@acme.com, admin@acme.com" />
          </FieldBlock>
          <FieldBlock>
            Default role
            <TextSelect defaultValue="agent">
              <option value="admin">Admin</option>
              <option value="agent">Agent</option>
              <option value="light">Light agent</option>
            </TextSelect>
          </FieldBlock>
          <Notice>Manual path keeps Team management separate from employee requester invites.</Notice>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  if (flowId === 'team-map') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="Map staff attributes and groups"
        subtitle="Drive roles, team membership, and routing from your directory."
        onClose={onClose}
        primaryLabel="Save mapping"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <AttributeMapper rows={STAFF_ATTR_MAP} audience="staff" />
      </WalkthroughShell>
    )
  }

  if (flowId === 'team-sso') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="Configure staff SSO"
        subtitle="Confirm agents can sign in before you expand the cohort."
        step={step}
        stepCount={2}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        primaryLabel={step === 0 ? 'Continue' : tested ? 'Save' : 'Test sign-in'}
        onPrimary={(done) => {
          if (step === 0) {
            setStep(1)
            return
          }
          if (!tested) {
            setTested(true)
            return
          }
          go(done, { markComplete: true })
        }}
      >
        {step === 0 ? (
          <FieldStack>
            <FieldBlock>
              SSO protocol
              <TextSelect defaultValue="saml">
                <option value="saml">SAML</option>
                <option value="oidc">OpenID Connect</option>
              </TextSelect>
            </FieldBlock>
            <FieldBlock>
              Metadata URL
              <TextInput defaultValue="https://acme.okta.com/app/exk123/sso/saml/metadata" />
            </FieldBlock>
          </FieldStack>
        ) : (
          <Notice $tone={tested ? 'success' : undefined}>
            {tested
              ? 'Test sign-in succeeded for your pilot admin account.'
              : 'Open a private window and sign in as a pilot agent to verify SSO.'}
          </Notice>
        )}
      </WalkthroughShell>
    )
  }

  if (flowId === 'team-create') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="Create or sync service teams"
        subtitle="These teams fulfill employee requests — IT, HR, Facilities, and more."
        onClose={onClose}
        primaryLabel="Save teams"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <ChoiceGrid>
          {['IT Service Desk', 'HR Services', 'Facilities', 'Access & Identity'].map((team) => (
            <ChoiceCard key={team} type="button" $selected>
              <ChoiceTitle>{team}</ChoiceTitle>
              <ChoiceDesc>Synced from directory group or created locally</ChoiceDesc>
            </ChoiceCard>
          ))}
        </ChoiceGrid>
      </WalkthroughShell>
    )
  }

  if (flowId === 'team-roles') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="Assign roles and permissions"
        onClose={onClose}
        primaryLabel="Save roles"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <MapTable>
          <MapRow>
            <strong>Group</strong>
            <span />
            <strong>Role</strong>
          </MapRow>
          {[
            ['zd-admins', 'Admin'],
            ['zd-it-agents', 'Agent'],
            ['zd-hr-agents', 'Agent'],
            ['zd-approvers', 'Light agent'],
          ].map(([g, r]) => (
            <MapRow key={g}>
              <span>{g}</span>
              <span>→</span>
              <span>{r}</span>
            </MapRow>
          ))}
        </MapTable>
      </WalkthroughShell>
    )
  }

  if (flowId === 'team-pilot') {
    return (
      <WalkthroughShell
        eyebrow="Team management"
        title="Test with a small staff group"
        onClose={onClose}
        primaryLabel="Mark pilot complete"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <FieldStack>
          <FieldBlock>
            Pilot group size
            <TextSelect value={pilotSize} onChange={(e) => setPilotSize(e.target.value)}>
              <option value="5">5 people</option>
              <option value="15">15 people</option>
              <option value="25">25 people</option>
            </TextSelect>
          </FieldBlock>
          <Checklist>
            <CheckItem>✓ Sign-in works via SSO</CheckItem>
            <CheckItem>✓ Correct teams and roles applied</CheckItem>
            <CheckItem>✓ Sample ticket visible to agents</CheckItem>
          </Checklist>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  // —— Channels ——
  if (
    flowId === 'channel-help-center' ||
    flowId === 'channel-email' ||
    flowId === 'channel-slack' ||
    flowId === 'channel-teams'
  ) {
    const labels = {
      'channel-help-center': {
        title: 'Configure Help Center',
        eyebrow: 'Employee channels',
        optional: false,
      },
      'channel-email': {
        title: 'Connect employee support email',
        eyebrow: 'Employee channels · Optional',
        optional: true,
      },
      'channel-slack': {
        title: 'Connect Slack for employees',
        eyebrow: 'Employee channels · Optional',
        optional: true,
      },
      'channel-teams': {
        title: 'Connect Microsoft Teams',
        eyebrow: 'Employee channels · Optional',
        optional: true,
      },
    }[flowId]

    const isHc = flowId === 'channel-help-center'
    const stepCount = isHc ? 2 : 3

    return (
      <WalkthroughShell
        eyebrow={labels.eyebrow}
        title={
          step === 0
            ? labels.title
            : step === 1
              ? 'Authorize and set routing'
              : 'Send a test message'
        }
        subtitle={
          labels.optional
            ? 'Skip if this channel is not applicable for your launch.'
            : 'Brand and publish the employee self-service portal.'
        }
        step={step}
        stepCount={stepCount}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        skipLabel={labels.optional ? 'Not applicable' : undefined}
        onSkip={
          labels.optional
            ? (close) => {
                onCompleteTask?.({
                  markSkipped: true,
                  channels: { [flowId.replace('channel-', '')]: false },
                })
                close()
              }
            : undefined
        }
        primaryLabel={step === stepCount - 1 ? 'Save channel' : 'Continue'}
        onPrimary={(done) => {
          if (step < stepCount - 1) {
            setStep((s) => s + 1)
            return
          }
          const key = flowId.replace('channel-', '')
          go(done, {
            markComplete: true,
            channels: { [key === 'help-center' ? 'helpCenter' : key]: true },
          })
        }}
      >
        {isHc && step === 0 && (
          <FieldStack>
            <FieldBlock>
              Help Center name
              <TextInput defaultValue="Acme Employee Help" />
            </FieldBlock>
            <FieldBlock>
              Brand color
              <TextInput defaultValue="#03363D" />
            </FieldBlock>
            <HelperText>Employees use this portal to browse knowledge and submit requests.</HelperText>
          </FieldStack>
        )}
        {isHc && step === 1 && (
          <Notice $tone="success">
            Help Center draft is ready. Publish when your request catalog has at least one live
            form.
          </Notice>
        )}
        {!isHc && step === 0 && (
          <FieldStack>
            <HelperText>
              Connector-style setup: pick workspace, grant bot permissions, then choose default
              routing — without leaving Launchpad.
            </HelperText>
            <FieldBlock>
              {flowId === 'channel-email' ? 'Support address' : 'Workspace / tenant'}
              <TextInput
                defaultValue={
                  flowId === 'channel-email'
                    ? 'help@employees.acme.com'
                    : flowId === 'channel-slack'
                      ? 'acme.slack.com'
                      : 'acme.onmicrosoft.com'
                }
              />
            </FieldBlock>
            {flowId !== 'channel-email' && (
              <Notice>OAuth consent is stubbed in this prototype — Continue simulates approval.</Notice>
            )}
          </FieldStack>
        )}
        {!isHc && step === 1 && (
          <FieldStack>
            <FieldBlock>
              Default fulfillment team
              <TextSelect defaultValue="it">
                <option value="it">IT Service Desk</option>
                <option value="hr">HR Services</option>
                <option value="triage">Central triage</option>
              </TextSelect>
            </FieldBlock>
            <FieldBlock>
              Notify channel (optional)
              <TextInput defaultValue="#employee-help" />
            </FieldBlock>
          </FieldStack>
        )}
        {!isHc && step === 2 && (
          <Notice $tone="success">
            Test {flowId === 'channel-email' ? 'email' : 'message'} delivered. Employees can reach
            this channel once you launch.
          </Notice>
        )}
      </WalkthroughShell>
    )
  }

  if (flowId === 'channel-preview') {
    return (
      <WalkthroughShell
        eyebrow="Employee channels"
        title="Preview the employee experience"
        subtitle="A lightweight look at how requests appear across configured channels."
        onClose={onClose}
        primaryLabel="Looks good"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <TwoCol>
          <PreviewPane>
            <HelperText style={{ marginBottom: 8 }}>
              <strong>Help Center</strong>
            </HelperText>
            <ChannelPreview>
              <Bubble $from="user">I need a laptop replacement</Bubble>
              <Bubble $from="agent">
                Choose your assigned device, tell us why you need a replacement, then pick from
                available models.
              </Bubble>
            </ChannelPreview>
          </PreviewPane>
          <PreviewPane>
            <HelperText style={{ marginBottom: 8 }}>
              <strong>Slack / Teams</strong>
            </HelperText>
            <ChannelPreview>
              <Bubble $from="user">/zendesk password reset</Bubble>
              <Bubble $from="agent">
                I can help with that — verify your identity, then I’ll open a request for Access &
                Identity.
              </Bubble>
            </ChannelPreview>
          </PreviewPane>
        </TwoCol>
      </WalkthroughShell>
    )
  }

  // —— Assets ——
  if (flowId === 'assets-connect') {
    return (
      <WalkthroughShell
        eyebrow="Assets and applications"
        title="Connect asset and SaaS sources"
        subtitle="Inventory powers assigned-device fields on request forms."
        step={step}
        stepCount={2}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        primaryLabel={step === 0 ? 'Continue' : 'Connect source'}
        primaryDisabled={step === 0 && !assetSource}
        onPrimary={(done) => {
          if (step === 0) {
            setStep(1)
            return
          }
          go(done, { assetSource, assetsConnected: true, markComplete: true })
        }}
      >
        {step === 0 ? (
          <ChoiceGrid>
            {ASSET_SOURCES.map((s) => (
              <ChoiceCard
                key={s.id}
                type="button"
                $selected={assetSource === s.id}
                onClick={() => setAssetSource(s.id)}
              >
                <ChoiceTitle>{s.title}</ChoiceTitle>
                <ChoiceDesc>{s.desc}</ChoiceDesc>
              </ChoiceCard>
            ))}
          </ChoiceGrid>
        ) : (
          <FieldStack>
            <FieldBlock>
              Connection name
              <TextInput defaultValue={`${assetSource} · Production`} />
            </FieldBlock>
            <FieldBlock>
              Auth method
              <TextSelect defaultValue="oauth">
                <option value="oauth">OAuth / admin consent</option>
                <option value="api">API token</option>
                <option value="upload">File upload</option>
              </TextSelect>
            </FieldBlock>
            <HelperText>Stubbed connector — no live inventory API calls in this prototype.</HelperText>
          </FieldStack>
        )}
      </WalkthroughShell>
    )
  }

  if (flowId === 'assets-sync') {
    return (
      <WalkthroughShell
        eyebrow="Assets and applications"
        title="Import or sync inventory"
        onClose={onClose}
        primaryLabel="Start sync"
        onPrimary={(done) => go(done, { assetsSynced: true, markComplete: true })}
      >
        <FieldStack>
          <Notice>Sync scope: active devices + SaaS assignments for employees in scope.</Notice>
          <MapTable>
            <MapRow>
              <strong>Sample record</strong>
              <span />
              <strong>Owner</strong>
            </MapRow>
            {SAMPLE_ASSETS.map((a) => (
              <MapRow key={a.id}>
                <span>
                  {a.id} · {a.model}
                </span>
                <span />
                <span>{a.owner}</span>
              </MapRow>
            ))}
          </MapTable>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  if (flowId === 'assets-validate') {
    return (
      <WalkthroughShell
        eyebrow="Assets and applications"
        title="Review ownership and fields"
        onClose={onClose}
        primaryLabel="Confirm mapping"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <AttributeMapper rows={ASSET_FIELD_MAP} audience="asset" />
        <Notice style={{ marginTop: 12 }}>
          Assigned assets (inventory) stay distinct from replacement product option lists used on
          forms.
        </Notice>
      </WalkthroughShell>
    )
  }

  // —— Catalog ——
  if (flowId === 'catalog-create') {
    return (
      <WalkthroughShell
        eyebrow="Request catalog"
        title="Create request types and services"
        onClose={onClose}
        primaryLabel="Save request types"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <ChoiceGrid>
          {[
            ['IT support', 'Troubleshoot devices, apps, and access'],
            ['Access request', 'Software and permission requests'],
            ['Equipment', 'Laptops, peripherals, and replacements'],
            ['HR question', 'Policies and people services'],
          ].map(([t, d]) => (
            <ChoiceCard key={t} type="button" $selected>
              <ChoiceTitle>{t}</ChoiceTitle>
              <ChoiceDesc>{d}</ChoiceDesc>
            </ChoiceCard>
          ))}
        </ChoiceGrid>
      </WalkthroughShell>
    )
  }

  if (flowId === 'catalog-forms') {
    return (
      <WalkthroughShell
        eyebrow="Request catalog"
        title="Configure forms and required fields"
        onClose={onClose}
        primaryLabel="Save forms"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <FieldStack>
          <FieldBlock>
            Form
            <TextSelect defaultValue="it">
              <option value="it">Troubleshoot an IT issue</option>
              <option value="access">Request access</option>
              <option value="hr">Ask HR</option>
            </TextSelect>
          </FieldBlock>
          <Checklist>
            <CheckItem>✓ Required fields and helper text</CheckItem>
            <CheckItem>✓ Visibility by department</CheckItem>
            <CheckItem>✓ Default owning team</CheckItem>
          </Checklist>
          <HelperText>
            Non-asset forms stay unblocked even if inventory is not connected yet.
          </HelperText>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  if (flowId === 'catalog-asset-form') {
    const blocked = !context.assetsConnected
    return (
      <WalkthroughShell
        eyebrow="Request catalog · Optional"
        title="Configure an asset-related form"
        subtitle="Example: laptop replacement"
        onClose={onClose}
        skipLabel="Skip for now"
        onSkip={(close) => {
          onCompleteTask?.({ markSkipped: true })
          close()
        }}
        primaryLabel={blocked ? 'Continue without device picker' : 'Save form'}
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <FieldStack>
          {blocked ? (
            <Notice $tone="warning">
              Connect your asset source to select an employee’s assigned device. You can still
              build the rest of this form — device selection stays unavailable until inventory is
              connected.
            </Notice>
          ) : (
            <Notice $tone="success">
              Asset source connected — assigned devices can populate the form picker.
            </Notice>
          )}
          <FieldBlock>
            Form fields
            <Checklist>
              <CheckItem>
                {blocked ? '○' : '✓'} Assigned device (from inventory)
              </CheckItem>
              <CheckItem>✓ Reason for replacement</CheckItem>
              <CheckItem>✓ Preferred model options (product list, not inventory)</CheckItem>
            </Checklist>
          </FieldBlock>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  // —— Workflows ——
  if (flowId === 'workflow-templates') {
    if (showActionFlow) {
      return (
        <ActionFlowCreator
          templateId={selectedTemplate}
          onClose={() => {
            setShowActionFlow(false)
            onClose?.()
          }}
          onComplete={() => {
            setShowActionFlow(false)
            onCompleteTask?.({ markComplete: true })
            onClose?.()
          }}
        />
      )
    }

    return (
      <WalkthroughShell
        eyebrow="Workflows and fulfillment"
        title="Start from a workflow template"
        subtitle="Clicking a template opens the advanced action flow creator with the prompt preloaded."
        onClose={onClose}
        primaryLabel="Open selected template"
        primaryDisabled={!selectedTemplate}
        onPrimary={() => {
          setShowActionFlow(true)
          onOpenActionFlow?.(selectedTemplate)
        }}
      >
        <ChoiceGrid>
          <ChoiceCard
            type="button"
            $selected={selectedTemplate === 'it-troubleshoot'}
            onClick={() => setSelectedTemplate('it-troubleshoot')}
          >
            <ChoiceTitle>Troubleshoot an IT issue</ChoiceTitle>
            <ChoiceDesc>Classify, enrich with device context, route, escalate.</ChoiceDesc>
          </ChoiceCard>
          <ChoiceCard
            type="button"
            $selected={selectedTemplate === 'laptop-replacement'}
            onClick={() => setSelectedTemplate('laptop-replacement')}
          >
            <ChoiceTitle>Request a laptop replacement</ChoiceTitle>
            <ChoiceDesc>Assigned asset → options → approvals → procurement.</ChoiceDesc>
          </ChoiceCard>
        </ChoiceGrid>
      </WalkthroughShell>
    )
  }

  if (flowId === 'workflow-routing') {
    return (
      <WalkthroughShell
        eyebrow="Workflows and fulfillment"
        title="Configure routing and approvals"
        onClose={onClose}
        primaryLabel="Save routing"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <FieldStack>
          <TwoCol>
            <FieldBlock>
              Default priority
              <TextSelect defaultValue="normal">
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
              </TextSelect>
            </FieldBlock>
            <FieldBlock>
              Escalation after
              <TextSelect defaultValue="4h">
                <option value="2h">2 business hours</option>
                <option value="4h">4 business hours</option>
                <option value="1d">1 business day</option>
              </TextSelect>
            </FieldBlock>
          </TwoCol>
          <FieldBlock>
            Manager approval required for
            <TextSelect defaultValue="equipment">
              <option value="equipment">Equipment over $500</option>
              <option value="access">Access to sensitive systems</option>
              <option value="none">No automatic approval</option>
            </TextSelect>
          </FieldBlock>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  if (flowId === 'workflow-test') {
    return (
      <WalkthroughShell
        eyebrow="Workflows and fulfillment"
        title="Test a fulfillment path"
        step={step}
        stepCount={2}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        primaryLabel={
          step === 0 ? 'Run test' : tested ? 'Mark complete' : 'Retry test'
        }
        onPrimary={(done) => {
          if (step === 0) {
            setStep(1)
            setTested(true)
            return
          }
          if (!tested) {
            setTested(true)
            return
          }
          go(done, { markComplete: true })
        }}
        secondaryLabel={step === 1 && tested ? 'Simulate failure' : undefined}
        onSecondary={
          step === 1
            ? () => {
                setTested(false)
              }
            : undefined
        }
      >
        {step === 0 ? (
          <HelperText>We’ll submit a sample “Troubleshoot an IT issue” request.</HelperText>
        ) : tested ? (
          <Notice $tone="success">Test succeeded — routed to IT Service Desk with Normal priority.</Notice>
        ) : (
          <Notice $tone="warning">Test failed — no matching group for routing. Adjust and retry.</Notice>
        )}
      </WalkthroughShell>
    )
  }

  // —— AI agents ——
  if (flowId === 'ai-knowledge') {
    return (
      <WalkthroughShell
        eyebrow="AI agents"
        title="Connect approved knowledge"
        onClose={onClose}
        primaryLabel="Connect sources"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <ChoiceGrid>
          {['Help Center articles', 'Approved Confluence spaces', 'Policy PDFs'].map((s) => (
            <ChoiceCard key={s} type="button" $selected>
              <ChoiceTitle>{s}</ChoiceTitle>
              <ChoiceDesc>Synced for grounded answers</ChoiceDesc>
            </ChoiceCard>
          ))}
        </ChoiceGrid>
      </WalkthroughShell>
    )
  }

  if (flowId === 'ai-configure') {
    return (
      <WalkthroughShell
        eyebrow="AI agents"
        title="Configure your AI agent"
        onClose={onClose}
        primaryLabel="Save agent"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <FieldStack>
          <FieldBlock>
            Agent name
            <TextInput defaultValue="Acme Employee Assistant" />
          </FieldBlock>
          <FieldBlock>
            Tone
            <TextSelect defaultValue="supportive">
              <option value="supportive">Supportive and clear</option>
              <option value="brief">Brief and direct</option>
            </TextSelect>
          </FieldBlock>
          <FieldBlock>
            Escalate when
            <TextSelect defaultValue="unsure">
              <option value="unsure">Confidence is low</option>
              <option value="sensitive">Topic is HR-sensitive</option>
              <option value="always-access">Always for access requests</option>
            </TextSelect>
          </FieldBlock>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  if (flowId === 'ai-test') {
    return (
      <WalkthroughShell
        eyebrow="AI agents"
        title="Test common and edge-case requests"
        onClose={onClose}
        primaryLabel="Mark tests complete"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <PreviewPane>
          <ChannelPreview>
            <Bubble $from="user">How do I reset my VPN password?</Bubble>
            <Bubble $from="agent">
              Here’s the approved reset path — and I’ll open a ticket if it still fails after these
              steps.
            </Bubble>
            <Bubble $from="user">Can you approve my laptop upgrade?</Bubble>
            <Bubble $from="agent">
              I can’t approve that — I’ll start a laptop replacement request for your manager.
            </Bubble>
          </ChannelPreview>
        </PreviewPane>
      </WalkthroughShell>
    )
  }

  if (flowId === 'ai-deploy') {
    const needsChannelSetup = !channelsConfigured
    const stepCount = needsChannelSetup ? 3 : 2
    return (
      <WalkthroughShell
        eyebrow="AI agents"
        title={
          needsChannelSetup
            ? step === 0
              ? 'Connect a channel before deploy'
              : step === 1
                ? 'Authorize channel for AI'
                : 'Deploy AI agent'
            : step === 0
              ? 'Choose deployment channels'
              : 'Deploy AI agent'
        }
        subtitle={
          needsChannelSetup
            ? 'Slack/Teams were not configured in Employee channels — we’ll include integration here.'
            : 'Channels already configured — deploy the agent only.'
        }
        step={step}
        stepCount={stepCount}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        primaryLabel={step === stepCount - 1 ? 'Deploy' : 'Continue'}
        onPrimary={(done) => {
          if (step < stepCount - 1) {
            setStep((s) => s + 1)
            return
          }
          go(done, {
            markComplete: true,
            channels: needsChannelSetup ? { slack: true } : undefined,
          })
        }}
      >
        {needsChannelSetup && step === 0 && (
          <ChoiceGrid>
            <ChoiceCard type="button" $selected>
              <ChoiceTitle>Slack</ChoiceTitle>
              <ChoiceDesc>Install bot and deploy answers in-channel</ChoiceDesc>
            </ChoiceCard>
            <ChoiceCard type="button">
              <ChoiceTitle>Microsoft Teams</ChoiceTitle>
              <ChoiceDesc>Deploy as a Teams app</ChoiceDesc>
            </ChoiceCard>
            <ChoiceCard type="button">
              <ChoiceTitle>Email</ChoiceTitle>
              <ChoiceDesc>Suggest replies on inbound employee email</ChoiceDesc>
            </ChoiceCard>
          </ChoiceGrid>
        )}
        {needsChannelSetup && step === 1 && (
          <Notice>Authorize the AI agent bot with the same workspace used for requests.</Notice>
        )}
        {((needsChannelSetup && step === 2) || (!needsChannelSetup && step === 0)) && (
          <Checklist>
            <CheckItem>✓ Slack {context.channels?.slack ? '(already connected)' : ''}</CheckItem>
            <CheckItem>✓ Teams {context.channels?.teams ? '(already connected)' : ''}</CheckItem>
            <CheckItem>✓ Email {context.channels?.email ? '(already connected)' : ''}</CheckItem>
          </Checklist>
        )}
        {!needsChannelSetup && step === 1 && (
          <Notice $tone="success">AI agent deployed to your connected employee channels.</Notice>
        )}
        {needsChannelSetup && step === 2 && (
          <Notice $tone="success">Channel connected and AI agent deployed.</Notice>
        )}
      </WalkthroughShell>
    )
  }

  // —— Invite employees (separate from staff) ——
  if (flowId === 'invite-method') {
    return (
      <WalkthroughShell
        eyebrow="Invite employees and launch"
        title="How will employee requesters get access?"
        subtitle="This path is separate from Team management, even if you reuse the same IdP."
        onClose={onClose}
        primaryLabel="Continue"
        primaryDisabled={!method}
        onPrimary={(done) => go(done, { employeeMethod: method, markComplete: true })}
      >
        <ChoiceGrid>
          <ChoiceCard type="button" $selected={method === 'scim'} onClick={() => setMethod('scim')}>
            <ChoiceTitle>Employee SCIM</ChoiceTitle>
            <ChoiceDesc>Distinct SCIM app for requesters — not the staff provisioning app.</ChoiceDesc>
          </ChoiceCard>
          <ChoiceCard
            type="button"
            $selected={method === 'other'}
            onClick={() => setMethod('other')}
          >
            <ChoiceTitle>CSV, directory sync, or email</ChoiceTitle>
            <ChoiceDesc>Import or invite employees without SCIM.</ChoiceDesc>
          </ChoiceCard>
        </ChoiceGrid>
        {context.staffIdpConnected && (
          <Notice style={{ marginTop: 12 }}>
            Staff IdP is already connected. You can reuse it for employees while keeping a separate
            SCIM application and attribute map.
          </Notice>
        )}
      </WalkthroughShell>
    )
  }

  if (flowId === 'invite-scim') {
    const stepCount = 3
    return (
      <WalkthroughShell
        eyebrow="Invite employees · Employee SCIM"
        title={
          step === 0
            ? 'Choose IdP for employee requesters'
            : step === 1
              ? 'Configure employee SCIM app'
              : 'Test employee provisioning'
        }
        subtitle="Separate from agents and admins."
        step={step}
        stepCount={stepCount}
        onClose={onClose}
        onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
        primaryLabel={step === 2 && !tested ? 'Test connection' : step === 2 ? 'Save' : 'Continue'}
        onPrimary={(done) => {
          if (step < 2) {
            setStep((s) => s + 1)
            return
          }
          if (!tested) {
            setTested(true)
            return
          }
          go(done, {
            employeeIdp: employeeProvider,
            employeeIdpConnected: true,
            markComplete: true,
          })
        }}
      >
        <IdpConnectorSteps
          audience="employees"
          step={step}
          provider={employeeProvider}
          setProvider={setEmployeeProvider}
          tenant={tenant}
          setTenant={setTenant}
          tested={tested}
          setTested={setTested}
        />
      </WalkthroughShell>
    )
  }

  if (flowId === 'invite-other') {
    return (
      <WalkthroughShell
        eyebrow="Invite employees"
        title="Import or invite employee requesters"
        onClose={onClose}
        primaryLabel="Continue"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <ChoiceGrid>
          <ChoiceCard type="button" $selected>
            <ChoiceTitle>CSV import</ChoiceTitle>
            <ChoiceDesc>Upload email, name, department</ChoiceDesc>
          </ChoiceCard>
          <ChoiceCard type="button">
            <ChoiceTitle>Email invites</ChoiceTitle>
            <ChoiceDesc>Send Help Center invite links</ChoiceDesc>
          </ChoiceCard>
        </ChoiceGrid>
      </WalkthroughShell>
    )
  }

  if (flowId === 'invite-map') {
    return (
      <WalkthroughShell
        eyebrow="Invite employees"
        title="Map employee attributes"
        onClose={onClose}
        primaryLabel="Save mapping"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <AttributeMapper rows={EMPLOYEE_ATTR_MAP} audience="employee" />
      </WalkthroughShell>
    )
  }

  if (flowId === 'invite-signin') {
    return (
      <WalkthroughShell
        eyebrow="Invite employees · Optional"
        title="Configure employee sign-in"
        onClose={onClose}
        skipLabel="Not applicable"
        onSkip={(close) => {
          onCompleteTask?.({ markSkipped: true })
          close()
        }}
        primaryLabel="Save sign-in"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <FieldStack>
          <FieldBlock>
            Authentication
            <TextSelect defaultValue="sso">
              <option value="sso">Employee SSO</option>
              <option value="hc">Help Center password</option>
            </TextSelect>
          </FieldBlock>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  if (flowId === 'invite-pilot') {
    return (
      <WalkthroughShell
        eyebrow="Invite employees"
        title="Pilot with a small employee group"
        onClose={onClose}
        primaryLabel="Pilot ready"
        onPrimary={(done) => go(done, { markComplete: true })}
      >
        <Checklist>
          <CheckItem>✓ Pilot employees can sign in</CheckItem>
          <CheckItem>✓ Channels show the right request options</CheckItem>
          <CheckItem>✓ Sample requests route correctly</CheckItem>
        </Checklist>
      </WalkthroughShell>
    )
  }

  if (flowId === 'invite-launch') {
    return (
      <WalkthroughShell
        eyebrow="Invite employees and launch"
        title="Expand rollout and communicate launch"
        onClose={onClose}
        primaryLabel="Launch Employee Service"
        onPrimary={(done) => go(done, { markComplete: true, launched: true })}
      >
        <FieldStack>
          <Notice $tone="success">
            You’re ready to expand beyond the pilot. Share how employees get help and which
            request types are live.
          </Notice>
          <FieldBlock>
            Launch announcement
            <TextInput defaultValue="Employee Help is live in Slack, Teams, and the Help Center." />
          </FieldBlock>
        </FieldStack>
      </WalkthroughShell>
    )
  }

  // Fallback
  return (
    <WalkthroughShell
      title="Task"
      subtitle={`Flow “${flowId}” is stubbed.`}
      onClose={onClose}
      primaryLabel="Mark complete"
      onPrimary={(done) => go(done, { markComplete: true })}
    >
      <HelperText>This task completes for prototype navigation.</HelperText>
    </WalkthroughShell>
  )
}
