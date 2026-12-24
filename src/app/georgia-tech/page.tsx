import { Column, Flex, Grid, Heading, Row, Tag, Text } from "@/once-ui/components";
import { baseURL, georgiaTech, person } from "@/app/resources";
import styles from "./page.module.scss";

export async function generateMetadata() {
  const title = georgiaTech.title;
  const description = georgiaTech.description;
  const ogImage = `${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${baseURL}${georgiaTech.path}`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const kbaiTopics = [
  {
    title: "Foundations & Representations",
    summary:
      "How an agent encodes knowledge so it can reason over it: semantic networks, frames, formal logic, scripts, and structure–behavior–function models.",
    tags: ["Semantic Networks", "Frames", "Logic", "Scripts"],
  },
  {
    title: "Search & Problem Solving",
    summary:
      "Classic symbolic problem-solving methods: generate and test, means-ends analysis, problem reduction, and production systems.",
    tags: ["Generate & Test", "MEA", "Problem Reduction", "SOAR"],
  },
  {
    title: "Planning & Reasoning",
    summary:
      "Handling goal conflicts and real-world context with partial-order and hierarchical planning, thematic roles, commonsense reasoning, and constraint propagation.",
    tags: ["POP & HTN", "Commonsense", "Constraint Propagation"],
  },
  {
    title: "Learning & Memory",
    summary:
      "Acquiring and refining knowledge over time through case-based reasoning, incremental concept learning, version spaces, explanation-based learning, and correcting mistakes.",
    tags: ["CBR", "Version Spaces", "EBL", "Error Repair"],
  },
  {
    title: "Analogy, Design & Metacognition",
    summary:
      "Transferring relational structure across domains, diagnosing faults, routine configuration, visuospatial reasoning, and self-monitoring strategies.",
    tags: ["Analogical Reasoning", "Diagnosis", "Meta-Reasoning"],
  },
];

const pipelineSteps = [
  { step: "1", title: "Input Grid", caption: "Load training & test puzzles" },
  { step: "2", title: "Generate Rules", caption: "Primitives, objects & sequences" },
  { step: "3", title: "Verify", caption: "Must pass every training pair" },
  { step: "4", title: "Apply & Rank", caption: "Return top 3 predictions" },
];

const arcConnections = [
  {
    concept: "Generate & Test",
    detail:
      "The agent proposes candidate transformations from its library (rotations, symmetry, color mapping, boolean operations) and keeps a rule only when it explains every training example.",
  },
  {
    concept: "Problem Reduction & HTN Planning",
    detail:
      "Complex puzzles break into smaller steps—splitting multi-panel grids, chaining up to three transformations in sequence, and running an object pipeline (segment, select, recolor, and rebuild).",
  },
  {
    concept: "Visuospatial & Analogical Reasoning",
    detail:
      "Grouping connected cells, measuring proximity, and finding centroid symmetry allow the agent to move beyond raw integer grids and reason over shapes and spatial relationships.",
  },
  {
    concept: "Constraint Propagation & Diagnosis",
    detail:
      "Structural preconditions quickly rule out incompatible strategies, while post-hoc error analysis identified assumptions that held on training grids but failed on unseen test cases.",
  },
  {
    concept: "Heuristics, Satisficing & Meta-Reasoning",
    detail:
      "Limiting chained rules to a depth of three keeps total runtime around two minutes, and reflecting on the agent's limits highlighted the gap between fixed heuristics and flexible human reasoning.",
  },
];

const challenges = [
  {
    title: "Building an Object-Level Pipeline",
    detail:
      "Early rules operated on the entire grid at once, which worked for simple rotations and reflections but broke down on multi-part puzzles. To handle harder tasks, I refactored the agent into a modular object-level pipeline: it segments the grid into distinct shapes using connected components, isolates target objects from reference objects based on color and proximity, applies typed transformations (such as recoloring, reflecting, or fitting shapes into gaps), and stitches the result back into a single output grid. Separating these stages made it much easier to add new behaviors without rewriting existing logic.",
  },
  {
    title: "Balancing Search Depth & Speed",
    detail:
      "Many puzzles cannot be solved in a single move—they require chaining steps in the right order, such as splitting a grid, filtering out noise, and combining the pieces. Allowing unrestricted combinations causes the search space to explode quickly, so I capped composed rule sequences at a depth of three and required every candidate to match all training examples before being applied to the test input. That trade-off kept the agent expressive enough for multi-step puzzles while finishing the full benchmark in roughly two minutes.",
  },
];

const arcMetrics = [
  { label: "Overall", value: "90 / 96" },
  { label: "Training", value: "48 / 48" },
  { label: "Test", value: "42 / 48" },
  { label: "Runtime", value: "~2 min" },
];

export default function GeorgiaTech() {
  return (
    <Column maxWidth="m" paddingY="l" paddingX="l" gap="xl">
      <Column gap="s">
        <Heading variant="display-strong-m">Georgia Tech Courses</Heading>
        <Text variant="body-default-m" onBackground="neutral-weak">
          {person.name} — M.S. in Artificial Intelligence (Fall 2026 – Present)
        </Text>
      </Column>

      <Column gap="l" padding="l" radius="l" border="neutral-alpha-medium">
        <Column gap="xs">
          <Row horizontal="space-between" vertical="center" gap="s" wrap>
            <Heading as="h2" variant="heading-strong-l">
              CS 7637: Knowledge-Based AI
            </Heading>
            <Tag size="s" variant="brand" label="First Course" />
          </Row>
        </Column>

        <Text variant="body-default-m" onBackground="neutral-weak">
          My first graduate course at Georgia Tech focused on building agents that represent
          knowledge explicitly and use it to reason, learn, plan, and explain decisions—bridging
          classic AI methods with ideas from human cognition.
        </Text>

        <Column gap="m">
          <Heading as="h3" variant="heading-strong-m">
            Key Topics Covered
          </Heading>
          <Grid columns="2" mobileColumns="1" fillWidth gap="12">
            {kbaiTopics.map((topic) => (
              <Column
                key={topic.title}
                gap="s"
                padding="m"
                radius="m"
                border="neutral-alpha-weak"
              >
                <Heading as="h4" variant="heading-strong-xs">
                  {topic.title}
                </Heading>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  {topic.summary}
                </Text>
                <Flex wrap gap="xs">
                  {topic.tags.map((tag) => (
                    <Tag key={tag} size="s" variant="neutral" label={tag} />
                  ))}
                </Flex>
              </Column>
            ))}
          </Grid>
        </Column>

        <Column gap="m" paddingTop="s">
          <Row horizontal="space-between" vertical="center" gap="s" wrap>
            <Heading as="h3" variant="heading-strong-m">
              Final Project: ARC-AGI Agent
            </Heading>
            <Tag size="s" variant="neutral" label="Rule-Based Agent" />
          </Row>

          <Text variant="body-default-s" onBackground="neutral-weak">
            Built a deterministic, rule-based agent to solve ARC-AGI grid puzzles by combining a
            library of spatial transformations, multi-step rule composition (up to depth three),
            and an object-level reasoning pipeline.
          </Text>

          <Grid columns="4" mobileColumns="2" fillWidth gap="12">
            {arcMetrics.map((metric) => (
              <Column
                key={metric.label}
                gap="2"
                padding="m"
                radius="m"
                border="neutral-alpha-weak"
              >
                <Text variant="label-default-xs" onBackground="neutral-weak">
                  {metric.label}
                </Text>
                <Text variant="heading-strong-m">{metric.value}</Text>
              </Column>
            ))}
          </Grid>

          <Column
            gap="s"
            padding="m"
            radius="m"
            border="neutral-alpha-weak"
          >
            <Text variant="heading-strong-xs">How the Agent Solves a Puzzle</Text>
            <Flex
              className={styles.flowRow}
              gap="8"
              vertical="center"
              horizontal="space-between"
            >
              {pipelineSteps.map((item, index) => (
                <Flex
                  key={item.step}
                  vertical="center"
                  gap="8"
                  className={styles.flowStep}
                >
                  <Column
                    fillWidth
                    gap="2"
                    padding="s"
                    radius="m"
                    border="neutral-alpha-medium"
                  >
                    <Text variant="label-default-xs" onBackground="brand-weak">
                      Step {item.step}
                    </Text>
                    <Text variant="label-strong-s">{item.title}</Text>
                    <Text variant="body-default-xs" onBackground="neutral-weak">
                      {item.caption}
                    </Text>
                  </Column>
                  {index < pipelineSteps.length - 1 && (
                    <span className={styles.arrow} aria-hidden="true">
                      →
                    </span>
                  )}
                </Flex>
              ))}
            </Flex>
          </Column>

          <Column gap="s" paddingTop="xs">
            <Heading as="h4" variant="heading-strong-s">
              How Lecture Concepts Tied Into the Project
            </Heading>
            <Column gap="s">
              {arcConnections.map((item) => (
                <Column
                  key={item.concept}
                  gap="4"
                  padding="m"
                  radius="m"
                  border="neutral-alpha-weak"
                >
                  <Text variant="heading-strong-xs">{item.concept}</Text>
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    {item.detail}
                  </Text>
                </Column>
              ))}
            </Column>
          </Column>

          <Column gap="s" paddingTop="xs">
            <Heading as="h4" variant="heading-strong-s">
              Challenges Faced
            </Heading>
            <Grid columns="2" mobileColumns="1" fillWidth gap="12">
              {challenges.map((challenge) => (
                <Column
                  key={challenge.title}
                  gap="4"
                  padding="m"
                  radius="m"
                  border="neutral-alpha-weak"
                >
                  <Text variant="heading-strong-xs">{challenge.title}</Text>
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    {challenge.detail}
                  </Text>
                </Column>
              ))}
            </Grid>
          </Column>
        </Column>
      </Column>
    </Column>
  );
}
