import { useMemo, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import CheckCircleFillIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react'
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react'
import UserGroupFillIcon from '@zendeskgarden/svg-icons/src/16/user-group-fill.svg?react'
import EmailFillIcon from '@zendeskgarden/svg-icons/src/16/email-fill.svg?react'
import Grid2x2FillIcon from '@zendeskgarden/svg-icons/src/16/grid-2x2-fill.svg?react'
import BookOpenFillIcon from '@zendeskgarden/svg-icons/src/16/book-open-fill.svg?react'
import SparkleFillIcon from '@zendeskgarden/svg-icons/src/16/sparkle-fill.svg?react'
import BotSparkleFillIcon from '@zendeskgarden/svg-icons/src/16/bot-sparkle-fill.svg?react'
import {
  collections,
  collectionStatus,
  nextRecommendedTask,
  overallProgress,
  visibleTasks,
  STATUS,
  COLLECTION_IDS,
} from './collections'
import { flora, SECTION_EASING } from './tokens'
import { FlowModal } from './flows/FlowModals'

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
`

const Page = styled.article`
  box-sizing: border-box;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 28px 40px 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 768px) {
    padding: 24px 16px 48px;
  }
`

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: ${riseIn} 0.45s ${SECTION_EASING} both;
`

const Eyebrow = styled.p`
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${flora.eyebrowFg};
`

const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${flora.defaultFg};
`

const Welcome = styled.p`
  margin: 0;
  max-width: 640px;
  font-size: 15px;
  line-height: 22px;
  color: ${flora.descFg};
`

const ProgressRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`

const ProgressTrack = styled.div`
  flex: 1;
  min-width: 160px;
  height: 8px;
  border-radius: 99px;
  background: ${flora.cardBorderSubtle};
  overflow: hidden;
`

const ProgressFill = styled.div`
  height: 100%;
  width: ${({ $pct }) => `${$pct}%`};
  background: ${flora.successFg};
  border-radius: 99px;
  transition: width 0.35s ${SECTION_EASING};
`

const ProgressLabel = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${flora.defaultFg};
  white-space: nowrap;
`

const CollectionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const CollectionCard = styled.section`
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  background: ${flora.white};
  overflow: hidden;
  animation: ${riseIn} 0.5s ${SECTION_EASING} both;
  animation-delay: ${({ $index }) => `${$index * 40}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const CollectionHeader = styled.button`
  width: 100%;
  display: grid;
  grid-template-columns: 36px 1fr auto auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border: none;
  background: ${({ $open }) => ($open ? flora.blue100 : flora.white)};
  border-left: 4px solid
    ${({ $status }) =>
      $status === STATUS.COMPLETE
        ? flora.successFg
        : $status === STATUS.IN_PROGRESS
          ? flora.blue600
          : 'transparent'};
  cursor: pointer;
  text-align: left;
  color: inherit;
  font: inherit;

  @media (max-width: 640px) {
    grid-template-columns: 36px 1fr auto;
    grid-template-rows: auto auto;
  }
`

const IconBadge = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $done }) => ($done ? flora.green100 : flora.subtleBg)};
  color: ${({ $done }) => ($done ? flora.successFg : flora.defaultFg)};

  svg {
    width: 16px;
    height: 16px;
  }
`

const CollectionText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

const CollectionTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: ${flora.defaultFg};
`

const CollectionOutcome = styled.span`
  font-size: 13px;
  line-height: 18px;
  color: ${flora.descFg};
`

const MetaCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;

  @media (max-width: 640px) {
    grid-column: 2;
    align-items: flex-start;
  }
`

const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ $status }) =>
    $status === STATUS.COMPLETE
      ? flora.green100
      : $status === STATUS.IN_PROGRESS
        ? flora.blue100
        : flora.subtleBg};
  color: ${({ $status }) =>
    $status === STATUS.COMPLETE
      ? flora.successFg
      : $status === STATUS.IN_PROGRESS
        ? flora.linkFg
        : flora.optionalFg};
`

const Effort = styled.span`
  font-size: 12px;
  color: ${flora.descFg};
`

const Chevron = styled.span`
  display: inline-flex;
  color: ${flora.descFg};
  transform: rotate(${({ $open }) => ($open ? 180 : 0)}deg);
  transition: transform 0.2s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`

const CollectionBody = styled.div`
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  flex-direction: column;
  gap: 12px;
  padding: 0 20px 20px;
  border-top: 1px solid ${flora.cardBorderSubtle};
  background: ${flora.white};
`

const Helper = styled.p`
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 18px;
  color: ${flora.descFg};
`

const NextAction = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${flora.defaultFg};

  strong {
    font-weight: 600;
  }
`

const TaskList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${flora.cardBorder};
  border-radius: 12px;
  overflow: hidden;
`

const TaskRow = styled.li`
  display: grid;
  grid-template-columns: 24px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid ${flora.cardBorderSubtle};
  background: ${({ $done }) => ($done ? 'rgba(240, 243, 227, 0.35)' : flora.white)};

  &:last-child {
    border-bottom: none;
  }
`

const TaskCheck = styled.span`
  display: inline-flex;
  color: ${({ $done }) => ($done ? flora.successFg : flora.cardBorder)};

  svg {
    width: 18px;
    height: 18px;
  }
`

const TaskText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

const TaskTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${flora.defaultFg};
`

const TaskHelper = styled.span`
  font-size: 12px;
  color: ${flora.descFg};
`

const TaskAction = styled.button`
  height: 32px;
  padding: 0 12px;
  border-radius: 99px;
  border: none;
  background: ${flora.emphasis};
  color: ${flora.white};
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: #1f2120;
  }

  &[data-variant='basic'] {
    background: transparent;
    color: ${flora.emphasis};
    border: 1px solid ${flora.inputBorder};
  }
`

const SoftTag = styled.span`
  display: inline-flex;
  margin-left: 8px;
  height: 20px;
  padding: 0 7px;
  align-items: center;
  border-radius: 99px;
  background: ${flora.subtleBg};
  color: ${flora.descFg};
  font-size: 11px;
  font-weight: 600;
  vertical-align: middle;
`

const ICONS = {
  [COLLECTION_IDS.TEAM]: UserGroupFillIcon,
  [COLLECTION_IDS.CHANNELS]: EmailFillIcon,
  [COLLECTION_IDS.ASSETS]: Grid2x2FillIcon,
  [COLLECTION_IDS.CATALOG]: BookOpenFillIcon,
  [COLLECTION_IDS.WORKFLOWS]: SparkleFillIcon,
  [COLLECTION_IDS.AI]: BotSparkleFillIcon,
  [COLLECTION_IDS.INVITE]: UserGroupFillIcon,
}

function statusLabel(status) {
  switch (status) {
    case STATUS.COMPLETE:
      return 'Complete'
    case STATUS.IN_PROGRESS:
      return 'In progress'
    case STATUS.OPTIONAL:
      return 'Optional'
    case STATUS.SKIPPED:
      return 'Skipped'
    default:
      return 'Not started'
  }
}

function emptyCircle() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Launchpad() {
  // Start collapsed so all 7 collection headers are visible on first paint.
  // Expanding Team management by default pushed collections 4–7 below the fold.
  const [openId, setOpenId] = useState(null)
  const [completed, setCompleted] = useState(() => new Set())
  const [skipped, setSkipped] = useState(() => new Set())
  const [activeFlow, setActiveFlow] = useState(null)
  const [ctx, setCtx] = useState({
    staffMethod: null,
    employeeMethod: null,
    staffIdp: null,
    employeeIdp: null,
    staffIdpConnected: false,
    employeeIdpConnected: false,
    assetsConnected: false,
    assetsSynced: false,
    channels: { helpCenter: false, email: false, slack: false, teams: false },
    launched: false,
  })

  const progress = useMemo(
    () => overallProgress(completed, skipped, ctx),
    [completed, skipped, ctx],
  )
  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0

  const handleTaskComplete = (taskId, extras = {}) => {
    setCtx((prev) => {
      const next = { ...prev, channels: { ...prev.channels } }
      if (extras.staffMethod) next.staffMethod = extras.staffMethod
      if (extras.employeeMethod) next.employeeMethod = extras.employeeMethod
      if (extras.staffIdp) next.staffIdp = extras.staffIdp
      if (extras.employeeIdp) next.employeeIdp = extras.employeeIdp
      if (extras.staffIdpConnected) next.staffIdpConnected = true
      if (extras.employeeIdpConnected) next.employeeIdpConnected = true
      if (extras.assetsConnected) next.assetsConnected = true
      if (extras.assetsSynced) next.assetsSynced = true
      if (extras.launched) next.launched = true
      if (extras.channels) {
        next.channels = { ...next.channels, ...extras.channels }
      }
      return next
    })

    if (extras.markSkipped) {
      setSkipped((prev) => new Set(prev).add(taskId))
    } else if (extras.markComplete !== false) {
      setCompleted((prev) => new Set(prev).add(taskId))
    }
  }

  return (
    <Page data-launchpad="es-account-onboarding">
      <Header>
        <Eyebrow>Employee Service · Account onboarding</Eyebrow>
        <Title>Account onboarding Launchpad</Title>
        <Welcome>
          Welcome — set up Employee Service so your team can fulfill requests and employees can
          get help where they work. Collections are ordered recommendations; work independently
          unless a task shows a real prerequisite.
        </Welcome>
        <ProgressRow>
          <ProgressLabel>
            {progress.done} of {progress.total} required tasks
          </ProgressLabel>
          <ProgressTrack aria-hidden="true">
            <ProgressFill $pct={pct} />
          </ProgressTrack>
          <ProgressLabel>{pct}%</ProgressLabel>
        </ProgressRow>
      </Header>

      <CollectionList>
        {collections.map((collection, index) => {
          const status = collectionStatus(collection, completed, skipped, ctx)
          const open = openId === collection.id
          const tasks = visibleTasks(collection, ctx)
          const next = nextRecommendedTask(collection, completed, skipped, ctx)
          const Icon = ICONS[collection.id] || SparkleFillIcon
          const doneCount = tasks.filter(
            (t) => completed.has(t.id) || skipped.has(t.id),
          ).length

          return (
            <CollectionCard key={collection.id} $index={index}>
              <CollectionHeader
                type="button"
                $open={open}
                $status={status}
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : collection.id)}
              >
                <IconBadge $done={status === STATUS.COMPLETE}>
                  {status === STATUS.COMPLETE ? <CheckCircleFillIcon /> : <Icon />}
                </IconBadge>
                <CollectionText>
                  <CollectionTitle>
                    {collection.order}. {collection.title}
                  </CollectionTitle>
                  <CollectionOutcome>{collection.outcome}</CollectionOutcome>
                </CollectionText>
                <MetaCol>
                  <StatusPill $status={status}>{statusLabel(status)}</StatusPill>
                  <Effort>
                    {doneCount}/{tasks.length} · {collection.effort}
                  </Effort>
                </MetaCol>
                <Chevron $open={open} aria-hidden="true">
                  <ChevronDownIcon />
                </Chevron>
              </CollectionHeader>

              <CollectionBody $open={open}>
                <Helper>{collection.helper}</Helper>
                {next && (
                  <NextAction>
                    <strong>Next:</strong> {next.title}
                  </NextAction>
                )}
                <TaskList>
                  {tasks.map((task) => {
                    const done = completed.has(task.id)
                    const wasSkipped = skipped.has(task.id)
                    return (
                      <TaskRow key={task.id} $done={done || wasSkipped}>
                        <TaskCheck $done={done || wasSkipped}>
                          {done || wasSkipped ? <CheckCircleFillIcon /> : emptyCircle()}
                        </TaskCheck>
                        <TaskText>
                          <TaskTitle>
                            {task.title}
                            {task.optional && <SoftTag>Optional</SoftTag>}
                            {wasSkipped && <SoftTag>Skipped</SoftTag>}
                            {task.softBlock === 'assets' && !ctx.assetsConnected && (
                              <SoftTag>Needs assets</SoftTag>
                            )}
                          </TaskTitle>
                          <TaskHelper>{task.helper}</TaskHelper>
                        </TaskText>
                        {!done && !wasSkipped ? (
                          <TaskAction
                            type="button"
                            onClick={() =>
                              setActiveFlow({
                                flowId: task.flow,
                                taskId: task.id,
                                collectionId: collection.id,
                              })
                            }
                          >
                            Start
                          </TaskAction>
                        ) : (
                          <TaskAction
                            type="button"
                            data-variant="basic"
                            onClick={() =>
                              setActiveFlow({
                                flowId: task.flow,
                                taskId: task.id,
                                collectionId: collection.id,
                              })
                            }
                          >
                            Review
                          </TaskAction>
                        )}
                      </TaskRow>
                    )
                  })}
                </TaskList>
              </CollectionBody>
            </CollectionCard>
          )
        })}
      </CollectionList>

      {ctx.launched && (
        <Helper as="div" style={{ padding: 16, borderRadius: 12, background: flora.green100 }}>
          Employee Service is marked launched for this prototype session. Reset by refreshing the
          page.
        </Helper>
      )}

      {activeFlow && (
        <FlowModal
          flowId={activeFlow.flowId}
          context={ctx}
          onClose={() => setActiveFlow(null)}
          onCompleteTask={(extras) => {
            handleTaskComplete(activeFlow.taskId, extras || { markComplete: true })
          }}
        />
      )}
    </Page>
  )
}
