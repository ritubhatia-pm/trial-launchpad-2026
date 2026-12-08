import { useState } from 'react'
import styled from 'styled-components'
import {
  WalkthroughShell,
  FieldStack,
  FieldBlock,
  TextInput,
  HelperText,
  Notice,
  PreviewPane,
} from '../WalkthroughShell'
import { flora } from '../tokens'

const PromptBox = styled.textarea`
  width: 100%;
  min-height: 110px;
  padding: 12px;
  border: 1px solid ${flora.inputBorder};
  border-radius: 10px;
  resize: vertical;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  color: ${flora.defaultFg};
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${flora.blue600};
    box-shadow: 0 0 0 2px ${flora.blue200};
  }
`

const Canvas = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 16px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

const NodeList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Node = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid ${flora.cardBorder};
  background: ${flora.white};
`

const NodeTitle = styled.strong`
  font-size: 13px;
  color: ${flora.defaultFg};
`

const NodeMeta = styled.span`
  font-size: 12px;
  color: ${flora.descFg};
`

const TEMPLATES = {
  'it-troubleshoot': {
    name: 'Troubleshoot an IT issue',
    prompt:
      'When an employee reports an IT issue, classify urgency, gather device and recent-change context, route to the right IT queue, and escalate if SLA risk appears.',
    nodes: [
      { title: 'Trigger', meta: 'New IT support request' },
      { title: 'Classify', meta: 'Priority from impact + urgency' },
      { title: 'Enrich', meta: 'Pull assigned device + recent tickets' },
      { title: 'Route', meta: 'IT Service Desk · Tier 1' },
      { title: 'Escalate', meta: 'If unresolved after 4 business hours' },
    ],
  },
  'laptop-replacement': {
    name: 'Request a laptop replacement',
    prompt:
      'When an employee requests a laptop replacement, confirm their assigned device, collect reason and preferred model options, require manager approval, then hand off to procurement and asset update.',
    nodes: [
      { title: 'Trigger', meta: 'Laptop replacement form submitted' },
      { title: 'Asset check', meta: 'Assigned device from inventory' },
      { title: 'Options', meta: 'Replacement product catalog (not inventory)' },
      { title: 'Approval', meta: 'Manager + IT asset owner' },
      { title: 'Fulfill', meta: 'Procurement → ship → update asset record' },
    ],
  },
}

export function ActionFlowCreator({ templateId, onClose, onComplete }) {
  const template = TEMPLATES[templateId] || TEMPLATES['it-troubleshoot']
  const [step, setStep] = useState(0)
  const [prompt, setPrompt] = useState(template.prompt)
  const [flowName, setFlowName] = useState(template.name)
  const [tested, setTested] = useState(false)
  const [testFailed, setTestFailed] = useState(false)

  const stepCount = 3

  const primaryLabel =
    step === 0 ? 'Generate flow' : step === 1 ? (tested ? 'Save flow' : 'Run test') : 'Done'

  return (
    <WalkthroughShell
      width={880}
      eyebrow="Advanced action flow creator"
      title={step === 0 ? 'Refine the prompt' : step === 1 ? 'Review generated flow' : 'Flow ready'}
      subtitle={
        step === 0
          ? 'Template prompt is preloaded. Adjust it before generating the action flow.'
          : step === 1
            ? 'Routing, approvals, and handoffs are drafted from your prompt.'
            : 'This fulfillment path is saved to your Employee Service workflows.'
      }
      step={step}
      stepCount={stepCount}
      onClose={onClose}
      onComplete={onComplete}
      onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}
      primaryLabel={primaryLabel}
      primaryDisabled={step === 0 && !prompt.trim()}
      onPrimary={(closeComplete) => {
        if (step === 0) {
          setStep(1)
          setTested(false)
          setTestFailed(false)
          return
        }
        if (step === 1 && !tested) {
          // Simulate occasional retry path for prototype realism
          if (!testFailed && flowName.toLowerCase().includes('fail')) {
            setTestFailed(true)
            return
          }
          setTested(true)
          setTestFailed(false)
          return
        }
        if (step === 1) {
          setStep(2)
          return
        }
        closeComplete()
      }}
      secondaryLabel={step === 1 && testFailed ? 'Retry test' : undefined}
      onSecondary={
        step === 1 && testFailed
          ? () => {
              setTestFailed(false)
              setTested(true)
            }
          : undefined
      }
    >
      {step === 0 && (
        <FieldStack>
          <FieldBlock>
            Flow name
            <TextInput value={flowName} onChange={(e) => setFlowName(e.target.value)} />
          </FieldBlock>
          <FieldBlock>
            Prompt
            <PromptBox
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              aria-label="Action flow prompt"
            />
          </FieldBlock>
          <HelperText>
            Tip: mention assigned assets separately from replacement product options when the
            request involves equipment.
          </HelperText>
        </FieldStack>
      )}

      {step === 1 && (
        <Canvas>
          <div>
            <HelperText style={{ marginBottom: 10 }}>Generated actions</HelperText>
            <NodeList>
              {template.nodes.map((node) => (
                <Node key={node.title}>
                  <NodeTitle>{node.title}</NodeTitle>
                  <NodeMeta>{node.meta}</NodeMeta>
                </Node>
              ))}
            </NodeList>
            {testFailed && (
              <Notice $tone="warning" style={{ marginTop: 12 }}>
                Test did not complete — sample approval timed out. Retry or adjust the escalation
                step.
              </Notice>
            )}
            {tested && !testFailed && (
              <Notice $tone="success" style={{ marginTop: 12 }}>
                Test succeeded — sample request routed and approval recorded.
              </Notice>
            )}
          </div>
          <PreviewPane>
            <HelperText style={{ marginBottom: 8, color: flora.defaultFg }}>
              <strong>{flowName}</strong>
            </HelperText>
            <HelperText>{prompt}</HelperText>
          </PreviewPane>
        </Canvas>
      )}

      {step === 2 && (
        <Notice $tone="success">
          <strong>{flowName}</strong> is available for request types in your catalog. You can
          refine conditions later in Admin Center → Workflows.
        </Notice>
      )}
    </WalkthroughShell>
  )
}
