import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import { Tooltip } from '@zendeskgarden/react-tooltips';
import { PALETTE } from '@zendeskgarden/react-theming';
import FileGenericIcon from '@zendeskgarden/svg-icons/src/16/file-generic-stroke.svg?react';
import CheckLgStrokeIcon from '@zendeskgarden/svg-icons/src/16/check-lg-stroke.svg?react';
import TrashStrokeIcon from '@zendeskgarden/svg-icons/src/16/trash-stroke.svg?react';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';
import ShoppingCartIcon from '@zendeskgarden/svg-icons/src/16/shopping-cart-stroke.svg?react';
import { RetailTestAgentModal } from './RetailTestAgentModal';
import { scaleLoad } from './loadPace';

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
        heading: 'Eligibility & calculation',
        steps: [
          { text: 'Check return eligibility using store policies and item status. Show the customer financial outcomes after returns or exchanges.' },
          {
            enhanced: true,
            addon: 'revenue',
            text: 'If the customer would rather cancel than return, check whether the order can still be canceled and offer that first.',
          },
        ],
      },
      {
        heading: 'Exchanges',
        steps: [
          { text: 'Identify replacement items, verify availability, and calculate price or shipping differences.', documentEnhanced: true },
          {
            enhanced: true,
            addon: 'revenue',
            text: 'Offer an exchange or store credit before issuing a refund to the original payment method.',
          },
        ],
      },
      {
        heading: 'Refunds',
        steps: [
          { text: 'Confirm the refund destination, like store credit or original payment. Share deadlines, labels, and drop-off steps.' },
        ],
      },
      {
        heading: 'Replacement & escalation',
        steps: [
          {
            enhanced: true,
            addon: 'photo-analysis',
            text: 'For damaged item claims, ask the customer for a photo and verify the damage before approving a replacement.',
          },
          { text: 'Ship free replacements when appropriate. Create replacement orders, confirm shipping addresses, or escalate.' },
          {
            enhanced: true,
            addon: 'recurring-issues',
            text: 'Log the issue against the product and flag it when the same complaint keeps coming up.',
          },
        ],
      },
      {
        heading: 'Refund status',
        steps: [
          { text: 'Check whether the return shipped or arrived and if the refund is on time. Share the refund date and escalate overdue refunds.' },
        ],
      },
    ],
  },
  {
    id: 'orders',
    title: 'Shopping Assistant',
    description:
      'Let your AI agent help shoppers find the right products and buy with confidence. Start with the standard process and build on it with your own policies.',
    doc: 'updated-policy.docx',
    hideArchive: true,
    addOns: [
      {
        id: 'revenue',
        title: 'Revenue protection',
        description: 'Add how it handles customers who want to cancel an order.',
      },
      {
        id: 'fraud',
        title: 'Fraud identification',
        description: 'Add checks for orders a customer doesn’t recognize.',
      },
      {
        id: 'recurring-issues',
        title: 'Recurring issues workflow',
        description: 'Add tracking for recurring complaints about the same product.',
      },
    ],
    test: {
      title: 'See it handle order changes',
      subtitle: 'Try asking it about changing or canceling an order.',
      questions: [
        'Show me eco-friendly trail running shoes',
        'Is this blender dishwasher safe?',
        'What accessories work best with this camera?',
      ],
    },
    preview: [
      {
        heading: 'Proactive engagement',
        body: 'Monitor a shopper’s behavioral signals—such as extended dwell time, checkout hesitation, or zero search results—and initiate a contextual conversation before the buyer drops off.',
      },
      {
        heading: 'Intent discovery',
        body: 'Understand what the customer is looking for',
      },
      {
        heading: 'Product discovery',
        body: 'Products are surfaced based on the intent discovery step or based on the interest displayed by the customers in particular product pages.',
      },
      {
        heading: 'Product comparison',
        body: 'This comparison is based on the information provided in the product description.',
      },
      {
        heading: 'Product Q&A',
        body: 'Answer product specification questions.',
      },
      {
        heading: 'Cart hesitation',
        body: 'Remove friction before checkout by answering questions regarding your products and policies, such as shipping, returns, cancellation, and payment.',
      },
      {
        heading: 'Cross-sell',
        body: 'Only triggered after the customer has added products to cart. The products in the cart are used as context to surface complementary products for cross-selling opportunities.',
      },
    ],
  },
  { id: 'tracking', title: 'Order tracking and status' },
  { id: 'fulfillment', title: 'Fulfillment and delivery issues' },
  { id: 'billing', title: 'Billing and payments' },
  { id: 'promos', title: 'Promotions and discounts' },
  { id: 'technical', title: 'Software and technical support' },
  { id: 'account', title: 'Account management' },
];

const DEFAULT_DESCRIPTION =
  'Let your AI agent check eligibility, process exchanges, and track refunds. Start with the standard process and build on it with your own policies.';

const DEFAULT_ADD_ONS = [
  {
    id: 'revenue',
    title: 'Revenue protection',
    description: 'Add how it handles customers who want to cancel instead of return.',
  },
  {
    id: 'photo-analysis',
    title: 'Damaged product photo analysis',
    description: 'Add photo verification for damaged item claims.',
  },
  {
    id: 'recurring-issues',
    title: 'Recurring issues workflow',
    description: 'Add tracking for recurring complaints about the same product.',
  },
];

const DEFAULT_DOC = 'Refunds_SOP.docx';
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
  background: ${({ $added }) => ($added ? '#d9ecfc' : tokens.iconBg)};
  color: ${tokens.emphasis};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const TileStatus = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  color: #293239;

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #038153;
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

const SectionLabel = styled.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${tokens.titleFg};
`;

const SectionHint = styled.p`
  margin: -8px 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${tokens.bodyFg};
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

const OutlineButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: ${palette.white};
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

const PreviewSection = styled.div`
  & + & {
    margin-top: 28px;
  }
`;

const PreviewHeading = styled.h3`
  margin: 0 0 4px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: #293239;
`;

const PreviewText = styled.p`
  margin: 0;
  color: #293239;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
`;

const PreviewList = styled.ul`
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
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: ${tokens.headerBg};
  border-top: 1px solid ${tokens.subtleBorder};
`;

const ArchiveButton = styled.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${tokens.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
`;

const DocumentAdded = styled.span`
  color: #228f67;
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

function WorkflowPreview({ workflow, addons, docState, onPublish, isPublishing, isPublished }) {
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
          const steps = section.steps?.filter((step) => !step.enhanced || addons?.[step.addon]);

          return (
            <PreviewSection key={section.heading}>
              <PreviewHeading>{section.heading}</PreviewHeading>
              {section.body ? (
                <PreviewText>{section.body}</PreviewText>
              ) : (
                <PreviewList>
                  {steps.map((step) => (
                    <PreviewStep
                      key={`${section.heading}-${section.steps.indexOf(step)}`}
                      $enhanced={Boolean(step.enhanced)}
                    >
                      {step.text}
                      {step.documentEnhanced && docState === 'ready' ? (
                        <DocumentAdded> {'{Added from uploaded document crawl.}'}</DocumentAdded>
                      ) : null}
                    </PreviewStep>
                  ))}
                </PreviewList>
              )}
            </PreviewSection>
          );
        })}
      </PreviewBody>
      <PreviewFooter>
        <ArchiveButton
          type="button"
          style={workflow.hideArchive ? { visibility: 'hidden' } : undefined}
        >
          Archive
        </ArchiveButton>
        <PublishButton
          type="button"
          onClick={onPublish}
          disabled={isPublishing || isPublished}
          $loading={isPublishing}
          $inactive={isPublished}
          aria-busy={isPublishing}
          aria-label={isPublishing ? 'Saving' : isPublished ? 'Saved' : 'Save'}
        >
          {isPublishing ? (
            <PublishDots aria-hidden="true">
              <PublishDot />
              <PublishDot />
              <PublishDot />
            </PublishDots>
          ) : (
            'Save'
          )}
        </PublishButton>
      </PreviewFooter>
    </PreviewCard>
  );
}

function DocumentationSection({ docName, docState, isDragOver, onPopulate, onClear, onDragOver, onDragLeave, onDrop }) {
  if (docState === 'processing') {
    return (
      <ProcessingRow role="status" aria-live="polite">
        <LoaderDots aria-hidden="true">
          <LoaderDot />
          <LoaderDot />
          <LoaderDot />
        </LoaderDots>
        <ProcessingCopy>
          This may take a few minutes. You can keep building out your agent.
        </ProcessingCopy>
      </ProcessingRow>
    );
  }

  if (docState === 'ready') {
    return (
      <FileRow>
        <FileGenericIcon aria-hidden="true" />
        <FileName>{docName}</FileName>
        <FileRemove type="button" onClick={onClear} aria-label={`Remove ${docName}`}>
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
      Drag and drop policies here.
    </Dropzone>
  );
}

export function RetailWorkflowsModal({ onClose, onComplete, onDoneForNow }) {
  const [step, setStep] = useState(1);
  const [selectedId, setSelectedId] = useState(WORKFLOWS[0].id);
  const [addonsById, setAddonsById] = useState({});
  const [docStateById, setDocStateById] = useState({});
  const [isDragOver, setIsDragOver] = useState(false);
  const [publishedIds, setPublishedIds] = useState([]);
  const [publishingIds, setPublishingIds] = useState([]);
  const [view, setView] = useState('workflows');
  const [finishedFirstWorkflow, setFinishedFirstWorkflow] = useState(false);
  const publishTimers = useRef([]);
  const exitFlowRef = useRef(() => {});
  const selected = WORKFLOWS.find((item) => item.id === selectedId) || WORKFLOWS[0];
  const addOns = selected.addOns || DEFAULT_ADD_ONS;
  const addons = addonsById[selectedId] || {};
  const docState = docStateById[selectedId] || 'empty';
  const isSelectedPublished = publishedIds.includes(selectedId);
  const isPublishing = publishingIds.includes(selectedId);

  const setDocState = (id, next) => setDocStateById((prev) => ({ ...prev, [id]: next }));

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

  useEffect(
    () => () => {
      publishTimers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const toggleAddon = (id) => {
    setAddonsById((prev) => {
      const current = prev[selectedId] || {};
      return { ...prev, [selectedId]: { ...current, [id]: !current[id] } };
    });
  };

  const populateDocument = () => {
    const id = selectedId;
    setIsDragOver(false);
    setDocState(id, 'processing');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waitMs = prefersReduced ? 800 : scaleLoad(DOC_PROCESS_MS);
    const timer = window.setTimeout(() => {
      setDocStateById((prev) => (prev[id] === 'processing' ? { ...prev, [id]: 'ready' } : prev));
    }, waitMs);
    publishTimers.current.push(timer);
  };

  const clearDocument = () => {
    setDocState(selectedId, 'empty');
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
    const waitMs = prefersReduced ? 800 : scaleLoad(PUBLISH_MS);
    const timer = window.setTimeout(() => {
      setPublishedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setPublishingIds((prev) => prev.filter((item) => item !== id));
    }, waitMs);
    publishTimers.current.push(timer);
  };

  const doneForNow = () => {
    if (onDoneForNow) onDoneForNow();
    else exitFlow();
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
    const currentIndex = WORKFLOWS.findIndex((item) => item.id === currentId);
    setSelectedId(WORKFLOWS[Math.min(currentIndex + 1, WORKFLOWS.length - 1)].id);
    setStep(1);
    setView('workflows');
  };

  return createPortal(
    <Overlay onMouseDown={exitFlow}>
      {view === 'test' ? (
        <RetailTestAgentModal
          test={selected.test}
          onClose={exitFlow}
          onDoneForNow={doneForNow}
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
                <Title id="retail-workflows-title">Give it some retail skills</Title>
                <Description>
                  Show your AI agent how to handle your most common retail requests.
                </Description>
                <WorkflowList>
                  {WORKFLOWS.map((workflow) => {
                    const added = publishedIds.includes(workflow.id);
                    return (
                    <WorkflowTile
                      key={workflow.id}
                      type="button"
                      $selected={workflow.id === selectedId}
                      onClick={() => {
                        setSelectedId(workflow.id);
                        if (workflow.preview) setStep(2);
                      }}
                    >
                      <TileIcon aria-hidden="true" $added={added}>
                        {added ? <ShoppingCartIcon /> : <FileGenericIcon />}
                      </TileIcon>
                      <TileCopy>
                        <TileTitle>{workflow.title}</TileTitle>
                        {added ? <TileStatus>Added</TileStatus> : null}
                      </TileCopy>
                    </WorkflowTile>
                    );
                  })}
                </WorkflowList>
              </>
            ) : (
              <>
                <Title id="retail-workflows-title">{selected.stepTitle || selected.title}</Title>
                <Description>{selected.description || DEFAULT_DESCRIPTION}</Description>
                <SectionLabel>Add your policies (optional)</SectionLabel>
                <SectionHint>Give it existing documentation so it does it your way.</SectionHint>
                <DocumentationSection
                  docName={selected.doc || DEFAULT_DOC}
                  docState={docState}
                  isDragOver={isDragOver}
                  onPopulate={populateDocument}
                  onClear={clearDocument}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                />
                <AddonSection>
                  <SectionLabel>Add related workflows (optional)</SectionLabel>
                  <Description>
                    Get your AI agent to handle more.
                  </Description>
                  {addOns.map((addon) => {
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
          <Tag>Retail workflow</Tag>
          <WorkflowPreview
            workflow={selected}
            addons={addons}
            docState={docState}
            onPublish={publishSelected}
            isPublishing={isPublishing}
            isPublished={isSelectedPublished}
          />
        </RightPane>
        </DialogBody>
          <Footer>
            <GhostButton type="button" onClick={exitFlow}>
              Close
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
                    <OutlineButton type="button" onClick={openTest}>
                      Test your AI agent again
                    </OutlineButton>
                  ) : (
                    <Tooltip
                      content="Please save before testing in your AI agent."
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
