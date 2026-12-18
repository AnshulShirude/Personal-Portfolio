"use client";

import {
  Column,
  Flex,
  Heading,
  SmartLink,
  Text,
  Row,
  SmartImage,
  Tag,
} from "@/once-ui/components";
import { formatDate } from "@/app/utils/formatDate";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  priority?: boolean;
  href: string;
  images?: string[];
  title: string;
  description: string;
  previewPoints?: string[];
  links?: Array<{ title: string; url: string }>;
  content: string;
  tag?: string;
  tech?: string[];
  publishedAt: string;
}

export function ProjectCard({
  priority,
  href,
  images,
  title,
  description,
  previewPoints = [],
  tag,
  tech = [],
  publishedAt,
}: ProjectCardProps) {
  return (
    <SmartLink href={href} className={`no-underline ${styles.cardLink}`}>
      <Column
        className={styles.card}
        fillHeight
        gap="s"
        padding="l"
        radius="l"
        border="neutral-alpha-medium"
      >
        <Column gap="s">
          {images?.[0] && (
            <SmartImage
              priority={priority}
              aspectRatio="16 / 9"
              radius="m"
              alt={title}
              src={images[0]}
              marginBottom="xs"
            />
          )}
          <Row horizontal="space-between" vertical="center" gap="s" wrap>
            <Heading as="h3" variant="heading-strong-s">
              {title}
            </Heading>
            {tag && <Tag size="s" variant="brand" label={tag} />}
          </Row>
          <Text variant="label-default-xs" onBackground="neutral-weak">
            {formatDate(publishedAt)}
          </Text>
          <Text variant="body-default-s" onBackground="neutral-weak">
            {description}
          </Text>
          {previewPoints.length > 0 && (
            <Column gap="xs" marginTop="xs">
              {previewPoints.slice(0, 2).map((point, index) => (
                <Text
                  key={index}
                  variant="body-default-s"
                  onBackground="neutral-weak"
                >
                  • {point}
                </Text>
              ))}
            </Column>
          )}
        </Column>

        {tech.length > 0 && (
          <Flex wrap gap="xs">
            {tech.map((item) => (
              <Tag key={item} size="s" variant="neutral" label={item} />
            ))}
          </Flex>
        )}
      </Column>
    </SmartLink>
  );
}
