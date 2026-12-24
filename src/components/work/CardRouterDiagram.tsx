"use client";

import { Column, Tag, Text, Row } from "@/once-ui/components";
import styles from "./CardRouterDiagram.module.scss";

type Step = {
  label: string;
  title: string;
  caption: string;
};

const ingestionSteps: Step[] = [
  {
    label: "Source",
    title: "Reward PDFs & Terms",
    caption: "Card fine print & Markdown seeds",
  },
  {
    label: "Embed",
    title: "Chunk & Vectorize",
    caption: "gemini-embedding-001 (768 dims)",
  },
  {
    label: "Store",
    title: "Neon pgvector",
    caption: "Indexed alongside card & MCC tables",
  },
];

const querySteps: Step[] = [
  {
    label: "Input",
    title: "Merchant / GPS",
    caption: "Fuzzy match via pg_trgm",
  },
  {
    label: "AI Layer",
    title: "LangGraph + RAG",
    caption: "Pulls relevant card fine print",
  },
  {
    label: "Math",
    title: "Decimal Scoring",
    caption: "Exact caps, rates & valuations",
  },
  {
    label: "Output",
    title: "Best Card",
    caption: "Structured JSON via Pydantic v2",
  },
];

function PipelineRow({
  heading,
  badge,
  steps,
}: {
  heading: string;
  badge: string;
  steps: Step[];
}) {
  return (
    <Column gap="s" padding="m" radius="l" border="neutral-alpha-medium">
      <Row horizontal="space-between" vertical="center" gap="s" wrap>
        <Text variant="heading-strong-xs">{heading}</Text>
        <Tag size="s" variant="brand" label={badge} />
      </Row>
      <div className={styles.flowRow}>
        {steps.map((step, index) => (
          <div key={step.title} className={styles.flowStep}>
            <Column
              fillWidth
              fillHeight
              gap="2"
              padding="s"
              radius="m"
              border="neutral-alpha-weak"
            >
              <Text variant="label-default-xs" onBackground="brand-weak">
                {step.label}
              </Text>
              <Text variant="label-strong-s">{step.title}</Text>
              <Text variant="body-default-xs" onBackground="neutral-weak">
                {step.caption}
              </Text>
            </Column>
            {index < steps.length - 1 && (
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </Column>
  );
}

export function CardRouterDiagram() {
  return (
    <Column gap="m" marginY="s">
      <PipelineRow
        heading="1. Knowledge Ingestion"
        badge="Offline"
        steps={ingestionSteps}
      />
      <PipelineRow
        heading="2. Real-Time Recommendation"
        badge="Per Query"
        steps={querySteps}
      />
    </Column>
  );
}
