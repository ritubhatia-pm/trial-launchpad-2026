import { useEffect, useMemo, useState } from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";
import {
  Button,
  Field,
  Textarea,
  ThemeProvider,
} from "@zendesk-ui/react-components";
import ZendeskIcon from "@zendesk-ui/assets/icons/20px/logo-zendesk-fill.svg?react";
import {
  DESCRIPTION_ERROR_COPY,
  DESCRIPTION_ERROR_REASONS,
  DESCRIPTION_ERROR_SAMPLES,
  assessBusinessDescription,
  getDescriptionErrorFromSearch,
  isServerDescriptionReason,
  reviewBusinessDescription,
} from "./businessDescription";
import { tone, type } from "./flora";

const GlobalStyle = createGlobalStyle`
  html, body, #root {
    width: 100%;
    min-height: 100%;
    margin: 0;
    background: ${({ theme }) => tone(theme, "canvas")};
  }

  body {
    overflow: auto;
  }

  * {
    box-sizing: border-box;
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px 64px;
  color: ${({ theme }) => tone(theme, "titleFg")};
  font-family: ${({ theme }) => theme.fonts.system};
`;

const Scene = styled.div`
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  animation: ${fadeIn} 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const BrandMark = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  color: ${({ theme }) => tone(theme, "titleFg")};

  svg {
    width: 52px;
    height: 52px;
    display: block;
  }
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const Title = styled.h1`
  margin: 0;
  ${type.h1}
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const Lead = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const FormField = styled(Field)`
  width: 100%;
  text-align: left;
`;

const DescriptionArea = styled(Textarea)`
  min-height: 120px;
  resize: vertical;
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

const ReasonRail = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 28px;
  max-width: 480px;
`;

const ReasonChip = styled.button`
  appearance: none;
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? tone(theme, "titleFg") : tone(theme, "border")};
  background: ${({ theme, $active }) =>
    $active ? tone(theme, "surface") : "transparent"};
  color: ${({ theme }) => tone(theme, "titleFg")};
  border-radius: 999px;
  padding: 6px 12px;
  ${type.sm}
  font-weight: 600;
  cursor: pointer;
`;

const REASON_LABELS = {
  insufficient: "Too short",
  gibberish: "Gibberish",
  inappropriate: "Inappropriate",
  moderation: "After review",
};

/**
 * Standalone review screen for failed no-website descriptions.
 * Query: ?reason=insufficient|gibberish|inappropriate|moderation
 *
 * `moderation` is a post-submit / LLM policy hold — the text can still pass
 * local checks; the error stays until the user rewrites and resubmits cleanly.
 */
export function NoWebsiteError({
  initialReason,
  onResolved,
  onBack,
  showReasonSwitcher = true,
}) {
  const [reason, setReason] = useState(
    () =>
      initialReason ||
      getDescriptionErrorFromSearch(
        typeof window !== "undefined" ? window.location.search : "",
      ),
  );
  /** Sticky server hold (e.g. LLM rejected after local OK). */
  const [serverReason, setServerReason] = useState(() =>
    isServerDescriptionReason(
      initialReason ||
        getDescriptionErrorFromSearch(
          typeof window !== "undefined" ? window.location.search : "",
        ),
    )
      ? "moderation"
      : null,
  );
  const [value, setValue] = useState(
    () => DESCRIPTION_ERROR_SAMPLES[reason] || "",
  );
  useEffect(() => {
    setValue(DESCRIPTION_ERROR_SAMPLES[reason] || "");
    setServerReason(isServerDescriptionReason(reason) ? reason : null);
  }, [reason]);

  useEffect(() => {
    if (typeof window === "undefined" || !showReasonSwitcher) return;
    const url = new URL(window.location.href);
    url.searchParams.set("reason", reason);
    window.history.replaceState({}, "", `${url.pathname}${url.search}`);
  }, [reason, showReasonSwitcher]);

  const live = useMemo(() => assessBusinessDescription(value), [value]);
  const activeReason = !live.ok
    ? live.reason
    : serverReason || null;
  const activeCopy = activeReason
    ? DESCRIPTION_ERROR_COPY[activeReason] || DESCRIPTION_ERROR_COPY.insufficient
    : null;
  const showError = Boolean(activeCopy);

  const submit = () => {
    const local = assessBusinessDescription(value);
    if (!local.ok) {
      setServerReason(null);
      setReason(local.reason);
      return;
    }
    const reviewed = reviewBusinessDescription(value);
    if (!reviewed.ok) {
      setServerReason(reviewed.reason);
      setReason(reviewed.reason);
      return;
    }
    setServerReason(null);
    onResolved?.(value);
  };

  const selectReason = (next) => {
    setReason(next);
  };

  return (
    <Page>
      <Scene>
        <BrandMark>
          <ZendeskIcon role="img" aria-label="Zendesk" />
        </BrandMark>
        <Intro>
          <Title id="v12-nowebsite-error-title">
            {showError
              ? activeCopy.title
              : "Tell us about your business"}
          </Title>
          <Lead>
            We&rsquo;ll use this to set up your trial and help your AI agent
            answer customers.
          </Lead>
        </Intro>
        <FormField>
          <Field.Label htmlFor="v12-nowebsite-error-desc">
            Enter 3-5 sentences about what your business does.
          </Field.Label>
          <DescriptionArea
            id="v12-nowebsite-error-desc"
            value={value}
            validation={showError ? "error" : undefined}
            onChange={(event) => {
              const next = event.target.value;
              setValue(next);
              /* Editing clears a sticky policy hold once the text no longer
                 matches the rejected sample — local issues still reappear. */
              if (
                serverReason &&
                next.trim() !==
                  (DESCRIPTION_ERROR_SAMPLES[serverReason] || "").trim()
              ) {
                setServerReason(null);
              }
            }}
            minRows={4}
            autoFocus
          />
          {showError ? (
            <Field.Message validation="error" role="alert">
              {activeCopy.message}
            </Field.Message>
          ) : (
            <Field.Hint>
              {isServerDescriptionReason(reason)
                ? "Looks clear of the last review issue — submit to continue."
                : "Looks good — continue to personalize your trial."}
            </Field.Hint>
          )}
        </FormField>
        <Actions>
          <Button
            isPrimary
            isStretched
            disabled={!value.trim()}
            onClick={submit}
          >
            {showError ? "Try again" : "Next"}
          </Button>
          <Button
            isBasic
            onClick={() => {
              if (onBack) onBack();
              else if (typeof window !== "undefined") {
                window.location.href = "../";
              }
            }}
          >
            Go back
          </Button>
        </Actions>
      </Scene>

      {showReasonSwitcher ? (
        <ReasonRail aria-label="Preview error reasons">
          {DESCRIPTION_ERROR_REASONS.map((id) => (
            <ReasonChip
              key={id}
              type="button"
              $active={reason === id}
              onClick={() => selectReason(id)}
            >
              {REASON_LABELS[id]}
            </ReasonChip>
          ))}
        </ReasonRail>
      ) : null}
    </Page>
  );
}

export default function NoWebsiteErrorApp() {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <NoWebsiteError
        onResolved={() => {
          window.location.href = "../?v12Frame=05d-desc-skeleton";
        }}
      />
    </ThemeProvider>
  );
}
