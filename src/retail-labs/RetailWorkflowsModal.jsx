import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { Tooltip } from '@zendeskgarden/react-tooltips';
import { PALETTE } from '@zendeskgarden/react-theming';
import FileGenericIcon from '@zendeskgarden/svg-icons/src/16/file-generic-stroke.svg?react';
import CheckLgStrokeIcon from '@zendeskgarden/svg-icons/src/16/check-lg-stroke.svg?react';
import TrashStrokeIcon from '@zendeskgarden/svg-icons/src/16/trash-stroke.svg?react';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';
import { RetailTestAgentModal } from './RetailTestAgentModal';

const palette = PALETTE;

const tokens = {
  titleFg: '#2f3941',
  bodyFg: '#68737d',
  emphasis: '#2f3130',
  primary: '#406cc4',
  subtleBorder: '#eae9e8',
  cardBorder: '#d8dcde',
  headerBg: '#f7f7f7',
  iconBg: '#e9ebed',
  purpleBg: '#eee7f3',
  tagBg: '#8d59b1',
  success: '#4b7d04',
  blueCard: '#edf7ff',
  blueBorder: '#cce0f1',
  dropBorder: '#8b8e89',
  disabledFg: '#8b8e89',
  disabledBg: 'rgba(100, 104, 100, 0.08)',
};

const WORKFLOWS = [
  {
    id: 'returns',
    title: 'Returns, refunds, and exchanges',
    preview: [
      {
        heading: 'Process a return',
        steps: [
          { text: <>Select <strong>Orders</strong> and open the customer’s order.</> },
          {
            enhanced: true,
            addon: 'revenue',
            text: 'Exclude in-store purchases, digital products, final sale items, and gift cards.',
          },
          { text: <>Select <strong>Process return</strong>.</> },
          {
            enhanced: true,
            addon: 'revenue',
            text: 'Select the items to return and enter the return reason.',
          },
          { text: <>Select <strong>Generate return label</strong>.</> },
        ],
      },
      {
        heading: 'Process a refund',
        steps: [
          { text: <>Open the original orders in <strong>Orders</strong>.</> },
          {
            enhanced: true,
            addon: 'bonus-1',
            text: 'Confirm the item qualifies for a refund and has not already been refunded.',
          },
          { text: <>Select <strong>Issue refund</strong>.</> },
          {
            enhanced: true,
            addon: 'bonus-1',
            text: 'Select the returned items and enter the refund reason.',
          },
          { text: <>Select <strong>Confirm refund</strong>.</> },
        ],
      },
      {
        heading: 'Process an exchange',
        steps: [
          { text: <>Select <strong>Orders</strong> and open the customer’s order.</> },
          {
            enhanced: true,
            addon: 'bonus-2',
            text: 'Confirm the replacement item is available before starting the exchange.',
          },
          { text: <>Select <strong>Create exchange</strong>.</> },
          { text: 'Select the original item to exchange and search for the replacement item.' },
          {
            enhanced: true,
            addon: 'bonus-2',
            text: 'Apply any price difference before saving the exchange.',
          },
          { text: <>Select <strong>Save exchange</strong>.</> },
        ],
      },
    ],
  },
  {
    id: 'orders',
    title: 'Order management',
    preview: [
      {
        heading: 'Look up an order',
        steps: [
          { text: <>Select <strong>Orders</strong> and search by order number or customer email.</> },
          { text: 'Open the matching order to review items, payment, and fulfillment status.' },
          {
            enhanced: true,
            addon: 'revenue',
            text: 'Flag high-value or prepaid orders for a payment-risk check before making changes.',
          },
          { text: 'Confirm the shipping address and promised delivery date with the customer.' },
        ],
      },
      {
        heading: 'Update an order',
        steps: [
          { text: <>Select <strong>Edit order</strong>.</> },
          { text: 'Add, remove, or replace line items, then update quantities.' },
          {
            enhanced: true,
            addon: 'bonus-1',
            text: 'Confirm inventory is reserved before promising a new ship date.',
          },
          { text: 'Recalculate tax and shipping, then review the updated order total.' },
          { text: <>Select <strong>Save order</strong> and notify the customer of the change.</> },
        ],
      },
      {
        heading: 'Cancel or hold an order',
        steps: [
          { text: 'Confirm the order has not already shipped.' },
          { text: <>Select <strong>Cancel order</strong> or <strong>Place on hold</strong>.</> },
          { text: 'Choose a reason and whether to restock inventory.' },
          {
            enhanced: true,
            addon: 'bonus-2',
            text: 'Apply any restocking or cancellation fee before confirming.',
          },
          { text: <>Select <strong>Confirm</strong> and send the customer a cancellation or hold notice.</> },
        ],
      },
    ],
  },
  { id: 'tracking', title: 'Order tracking and status' },
  { id: 'promos', title: 'Promotions and discounts' },
  { id: 'fulfillment', title: 'Fulfillment and delivery' },
  { id: 'billing', title: 'Billing and payments' },
  { id: 'missing', title: 'Missing or incorrect items' },
];

const ADD_ONS = [
  {
    id: 'revenue',
    title: 'Revenue protection',
    description: 'Asks customers to send a photograph of the item before processing a return or refund.',
  },
  { id: 'bonus-1', title: 'Other bonus agent', description: 'Description...' },
  { id: 'bonus-2', title: 'Other bonus agent', description: 'Description...' },
];

const POPULATED_DOC = 'updated-return-policy.docx';
const DOC_PROCESS_MS = 60000;
const PUBLISH_MS = 10000;

const overlayFadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const dialogPopIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${overlayFadeIn} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dialog = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 987px;
  max-width: calc(100vw - 48px);
  height: 708px;
  max-height: calc(100vh - 48px);
  background: ${palette.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${dialogPopIn} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    height: auto;
    max-height: calc(100vh - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const DialogBody = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;

  @media (max-width: 860px) {
    flex-direction: column;
    overflow-y: auto;
  }
`;

const LeftPane = styled.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 457px;
  min-width: 0;
  background: ${palette.white};

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`;

const LeftScroll = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 40px 40px 24px;
`;

const StepLabel = styled.p`
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${tokens.titleFg};
`;

const Title = styled.h2`
  margin: 0 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${tokens.titleFg};
`;

const Description = styled.p`
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const WorkflowList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const WorkflowTile = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px 12px 12px 20px;
  border: ${({ $selected }) =>
    $selected ? `2px solid ${tokens.primary}` : `1px solid ${tokens.subtleBorder}`};
  border-radius: 8px;
  background: ${palette.white};
  text-align: left;
  cursor: pointer;
`;

const TileIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${tokens.iconBg};
  color: ${tokens.emphasis};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const TileCopy = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const TileTitle = styled.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${tokens.emphasis};
`;

const TileStatus = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: #293239;
`;

const StatusDot = styled.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1.5px solid ${({ $published }) => ($published ? tokens.success : '#c2c8cc')};
  background: ${({ $published }) => ($published ? tokens.success : 'transparent')};
  box-sizing: border-box;
`;

const SectionLabel = styled.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const Dropzone = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 64px;
  margin-bottom: 20px;
  padding: 16px;
  border: 1px dashed ${({ $active }) => ($active ? tokens.primary : tokens.dropBorder)};
  border-radius: 8px;
  background: ${({ $active }) => ($active ? '#f3f6fb' : palette.white)};
  color: #646864;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-align: center;
  cursor: pointer;
`;

const loaderDots = keyframes`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`;

const ProcessingRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  margin-bottom: 20px;
  pointer-events: none;
`;

const LoaderDots = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
`;

const LoaderDot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${tokens.emphasis};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${loaderDots} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;

const ProcessingCopy = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const FileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  margin-bottom: 20px;
  padding: 0 12px;
  border: 1px solid ${tokens.subtleBorder};
  border-radius: 8px;
  background: ${palette.white};
`;

const FileName = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const FileRemove = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${tokens.emphasis};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const AddonSection = styled.div`
  position: relative;
  z-index: 1;
  pointer-events: auto;
`;

const AddonCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin-bottom: 8px;
  padding: 12px;
  border: 1px solid ${tokens.blueBorder};
  border-radius: 8px;
  background: ${tokens.blueCard};
  cursor: pointer;
`;

const SquareCheck = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border: 1.5px solid ${({ $checked }) => ($checked ? tokens.primary : '#68737d')};
  border-radius: 4px;
  background: ${({ $checked }) => ($checked ? tokens.primary : palette.white)};
  box-sizing: border-box;
  color: ${palette.white};

  svg {
    width: 10px;
    height: 10px;
  }
`;

const AddonTitle = styled.span`
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const AddonBody = styled.span`
  display: block;
  margin-top: 4px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const Footer = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 0 0 80px;
  gap: 12px;
  height: 80px;
  padding: 0 40px;
  border-top: 1px solid ${tokens.subtleBorder};
  background: ${palette.white};
`;

const FooterRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const GhostButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${tokens.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;

const PrimaryButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${tokens.emphasis};
  color: ${palette.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`;

const DisabledButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${tokens.disabledBg};
  color: ${tokens.disabledFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: default;
  pointer-events: none;
`;

const TooltipTarget = styled.span`
  display: inline-flex;
`;

const RightPane = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding: 32px;
  background: ${tokens.purpleBg};
`;

const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 24px;
  background: transparent;
  color: ${palette.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const Tag = styled.span`
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${tokens.tagBg};
  color: ${palette.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
`;

const PreviewCard = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  background: ${palette.white};
  border: 1px solid ${tokens.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`;

const PreviewHeader = styled.div`
  padding: 12px 24px;
  background: ${tokens.headerBg};
  border-bottom: 1px solid ${tokens.cardBorder};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const PreviewBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px 32px;
`;

const PreviewHeading = styled.h3`
  margin: 16px 0 8px;
  font-size: 14px;
  line-height: 25px;
  font-weight: 700;
  color: #293239;

  &:first-child {
    margin-top: 0;
  }
`;

const PreviewList = styled.ol`
  margin: 0;
  padding-left: 20px;
  color: #293239;
  font-size: 14px;
  line-height: 25px;
  letter-spacing: -0.154px;

  strong {
    font-weight: 700;
  }
`;

const addonIn = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`;

const PreviewStep = styled.li`
  color: ${({ $enhanced }) => ($enhanced ? tokens.success : '#293239')};

  ${({ $enhanced }) =>
    $enhanced &&
    css`
      animation: ${addonIn} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`;

const PreviewFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 20px;
  background: ${tokens.headerBg};
  border-top: 1px solid ${tokens.subtleBorder};
`;

const PublishButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 88px;
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: ${({ $inactive }) => ($inactive ? tokens.disabledBg : tokens.success)};
  color: ${({ $inactive }) => ($inactive ? tokens.disabledFg : palette.white)};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: ${({ $loading, $inactive }) => ($loading ? 'progress' : $inactive ? 'default' : 'pointer')};

  &:disabled {
    cursor: ${({ $loading }) => ($loading ? 'progress' : 'default')};
  }
`;

const PublishDots = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 16px;
`;

const PublishDot = styled.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${palette.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${loaderDots} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;

function WorkflowPreview({ workflow, addons, onPublish, isPublishing, isPublished }) {
  const sections = workflow.preview || [
    {
      heading: workflow.title,
      steps: [{ text: 'This retail workflow is ready to customize.' }],
    },
  ];

  return (
    <PreviewCard>
      <PreviewHeader>{workflow.title}</PreviewHeader>
      <PreviewBody>
        {sections.map((section) => {
          const steps = section.steps.filter((step) => !step.enhanced || addons?.[step.addon]);

          return (
            <div key={section.heading}>
              <PreviewHeading>{section.heading}</PreviewHeading>
              <PreviewList>
                {steps.map((step, index) => (
                  <PreviewStep
                    key={`${section.heading}-${index}`}
                    $enhanced={Boolean(step.enhanced)}
                  >
                    {step.text}
                  </PreviewStep>
                ))}
              </PreviewList>
            </div>
          );
        })}
      </PreviewBody>
      <PreviewFooter>
        <PublishButton
          type="button"
          onClick={onPublish}
          disabled={isPublishing || isPublished}
          $loading={isPublishing}
          $inactive={isPublished}
          aria-busy={isPublishing}
          aria-label={isPublishing ? 'Publishing' : isPublished ? 'Published' : 'Publish'}
        >
          {isPublishing ? (
            <PublishDots aria-hidden="true">
              <PublishDot />
              <PublishDot />
              <PublishDot />
            </PublishDots>
          ) : (
            'Publish'
          )}
        </PublishButton>
      </PreviewFooter>
    </PreviewCard>
  );
}

function DocumentationSection({ docState, isDragOver, onPopulate, onClear, onDragOver, onDragLeave, onDrop }) {
  if (docState === 'processing') {
    return (
      <ProcessingRow role="status" aria-live="polite">
        <LoaderDots aria-hidden="true">
          <LoaderDot />
          <LoaderDot />
          <LoaderDot />
        </LoaderDots>
        <ProcessingCopy>
          This may take a few minutes. Feel free to continue building out your agent while this
          finishes.
        </ProcessingCopy>
      </ProcessingRow>
    );
  }

  if (docState === 'ready') {
    return (
      <FileRow>
        <FileGenericIcon aria-hidden="true" />
        <FileName>{POPULATED_DOC}</FileName>
        <FileRemove type="button" onClick={onClear} aria-label={`Remove ${POPULATED_DOC}`}>
          <TrashStrokeIcon />
        </FileRemove>
      </FileRow>
    );
  }

  return (
    <Dropzone
      type="button"
      $active={isDragOver}
      onClick={onPopulate}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      Drag and drop additional documentation here.
    </Dropzone>
  );
}

export function RetailWorkflowsModal({ onClose, onComplete }) {
  const [step, setStep] = useState(1);
  const [selectedId, setSelectedId] = useState(WORKFLOWS[0].id);
  const [addons, setAddons] = useState({});
  const [docState, setDocState] = useState('empty');
  const [isDragOver, setIsDragOver] = useState(false);
  const [publishedIds, setPublishedIds] = useState([]);
  const [publishingIds, setPublishingIds] = useState([]);
  const [view, setView] = useState('workflows');
  const [finishedFirstWorkflow, setFinishedFirstWorkflow] = useState(false);
  const publishTimers = useRef([]);
  const exitFlowRef = useRef(() => {});
  const selected = WORKFLOWS.find((item) => item.id === selectedId) || WORKFLOWS[0];
  const isSelectedPublished = publishedIds.includes(selectedId);
  const isPublishing = publishingIds.includes(selectedId);

  const exitFlow = () => {
    if (finishedFirstWorkflow) onComplete?.();
    else onClose?.();
  };
  exitFlowRef.current = exitFlow;

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') exitFlowRef.current();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (docState !== 'processing') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waitMs = prefersReduced ? 800 : DOC_PROCESS_MS;
    const timer = window.setTimeout(() => setDocState('ready'), waitMs);
    return () => window.clearTimeout(timer);
  }, [docState]);

  useEffect(
    () => () => {
      publishTimers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const toggleAddon = (id) => {
    setAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const populateDocument = () => {
    setIsDragOver(false);
    setDocState('processing');
  };

  const clearDocument = () => {
    setDocState('empty');
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (event) => {
    event.preventDefault();
    populateDocument();
  };

  const publishSelected = () => {
    if (publishedIds.includes(selectedId) || publishingIds.includes(selectedId)) return;

    const id = selectedId;
    setPublishingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waitMs = prefersReduced ? 800 : PUBLISH_MS;
    const timer = window.setTimeout(() => {
      setPublishedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setPublishingIds((prev) => prev.filter((item) => item !== id));
    }, waitMs);
    publishTimers.current.push(timer);
  };

  const openTest = () => {
    setFinishedFirstWorkflow(true);
    setView('test');
  };

  const backToWorkflow = () => setView('workflows');

  const buildNextWorkflow = () => {
    const currentId = selectedId;
    setFinishedFirstWorkflow(true);
    setPublishedIds((prev) => (prev.includes(currentId) ? prev : [...prev, currentId]));
    setSelectedId(WORKFLOWS[1].id);
    setStep(1);
    setView('workflows');
  };

  return createPortal(
    <Overlay onMouseDown={exitFlow}>
      {view === 'test' ? (
        <RetailTestAgentModal
          onClose={exitFlow}
          onBackToWorkflow={backToWorkflow}
          onBuildNextWorkflow={buildNextWorkflow}
        />
      ) : (
      <Dialog
        role="dialog"
        aria-labelledby="retail-workflows-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <DialogBody>
        <LeftPane>
          <LeftScroll>
            <StepLabel>Step {step} of 2</StepLabel>
            {step === 1 ? (
              <>
                <Title id="retail-workflows-title">Automate your retail processes</Title>
                <Description>
                  Customize our OOTB AI retail workflows to match your business processes.
                </Description>
                <WorkflowList>
                  {WORKFLOWS.map((workflow) => {
                    const isPublished = publishedIds.includes(workflow.id);
                    return (
                    <WorkflowTile
                      key={workflow.id}
                      type="button"
                      $selected={workflow.id === selectedId}
                      onClick={() => setSelectedId(workflow.id)}
                    >
                      <TileIcon aria-hidden="true">
                        <FileGenericIcon />
                      </TileIcon>
                      <TileCopy>
                        <TileTitle>{workflow.title}</TileTitle>
                        <TileStatus>
                          <StatusDot $published={isPublished} aria-hidden="true" />
                          {isPublished ? 'Published' : 'Draft'}
                        </TileStatus>
                      </TileCopy>
                    </WorkflowTile>
                    );
                  })}
                </WorkflowList>
              </>
            ) : (
              <>
                <Title id="retail-workflows-title">{selected.title}</Title>
                <Description>
                  Add documentation to enrich your agent’s knowledge about your returns, refunds,
                  and exchanges processes.
                </Description>
                <SectionLabel>Add your documentation</SectionLabel>
                <DocumentationSection
                  docState={docState}
                  isDragOver={isDragOver}
                  onPopulate={populateDocument}
                  onClear={clearDocument}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                />
                <AddonSection>
                  <SectionLabel>Custom agent add-ons</SectionLabel>
                  <Description>
                    Add these ready-to-use custom agents to enhance your procedures.
                  </Description>
                  {ADD_ONS.map((addon) => {
                    const checked = !!addons[addon.id];
                    return (
                    <AddonCard
                      key={addon.id}
                      role="checkbox"
                      aria-checked={checked}
                      tabIndex={0}
                      onClick={() => toggleAddon(addon.id)}
                      onKeyDown={(event) => {
                        if (event.key === ' ' || event.key === 'Enter') {
                          event.preventDefault();
                          toggleAddon(addon.id);
                        }
                      }}
                    >
                      <SquareCheck $checked={checked} aria-hidden="true">
                        {checked ? <CheckLgStrokeIcon /> : null}
                      </SquareCheck>
                      <span>
                        <AddonTitle>{addon.title}</AddonTitle>
                        <AddonBody>{addon.description}</AddonBody>
                      </span>
                    </AddonCard>
                    );
                  })}
                </AddonSection>
              </>
            )}
          </LeftScroll>
        </LeftPane>

        <RightPane>
          <CloseButton type="button" onClick={exitFlow} aria-label="Close">
            <XIcon />
          </CloseButton>
          <Tag>AI Workflow</Tag>
          <WorkflowPreview
            workflow={selected}
            addons={addons}
            onPublish={publishSelected}
            isPublishing={isPublishing}
            isPublished={isSelectedPublished}
          />
        </RightPane>
        </DialogBody>
          <Footer>
            <GhostButton type="button" onClick={exitFlow}>
              Cancel
            </GhostButton>
            <FooterRight>
              {step === 1 ? (
                <PrimaryButton type="button" onClick={() => setStep(2)}>
                  Next
                </PrimaryButton>
              ) : (
                <>
                  <GhostButton type="button" onClick={() => setStep(1)}>
                    Back
                  </GhostButton>
                  {isSelectedPublished ? (
                    <PrimaryButton type="button" onClick={openTest}>
                      Test your AI agent again
                    </PrimaryButton>
                  ) : (
                    <Tooltip
                      content="Please click publish before testing in your AI agent."
                      placement="top"
                      type="dark"
                      zIndex={1100}
                    >
                      <TooltipTarget>
                        <DisabledButton type="button" disabled>
                          Test your AI agent again
                        </DisabledButton>
                      </TooltipTarget>
                    </Tooltip>
                  )}
                </>
              )}
            </FooterRight>
          </Footer>
      </Dialog>
      )}
    </Overlay>,
    document.body,
  );
}

export default RetailWorkflowsModal;
