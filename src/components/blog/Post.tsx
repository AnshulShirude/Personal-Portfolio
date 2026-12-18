"use client";

import {
  Column,
  Flex,
  Heading,
  Row,
  SmartImage,
  SmartLink,
  Tag,
  Text,
} from "@/once-ui/components";
import styles from "./Posts.module.scss";
import { formatDate } from "@/app/utils/formatDate";

interface PostProps {
  post: any;
  thumbnail: boolean;
  direction?: "row" | "column";
}

export default function Post({ post, thumbnail, direction }: PostProps) {
  return (
    <SmartLink
      fillWidth
      unstyled
      className={styles.cardLink}
      key={post.slug}
      href={`/clubs/${post.slug}`}
    >
      <Flex
        position="relative"
        transition="micro-medium"
        direction={direction}
        radius="l"
        border="neutral-alpha-medium"
        className={styles.hover}
        mobileDirection="column"
        fillWidth
        fillHeight
      >
        {post.metadata.image && thumbnail && (
          <SmartImage
            priority
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 640px"
            border="neutral-alpha-weak"
            cursor="interactive"
            radius="l"
            src={post.metadata.image}
            alt={"Thumbnail of " + post.metadata.title}
            aspectRatio="16 / 9"
          />
        )}
        <Column position="relative" fillWidth gap="s" padding="l">
          <Row horizontal="space-between" vertical="center" gap="s" wrap>
            <Heading as="h3" variant="heading-strong-s" wrap="balance">
              {post.metadata.title}
            </Heading>
            {post.metadata.tag && (
              <Tag size="s" variant="brand" label={post.metadata.tag} />
            )}
          </Row>
          <Text variant="label-default-xs" onBackground="neutral-weak">
            {formatDate(post.metadata.publishedAt, false)}
          </Text>
          {post.metadata.summary && (
            <Text variant="body-default-s" onBackground="neutral-weak">
              {post.metadata.summary}
            </Text>
          )}
          {post.metadata.preview && post.metadata.preview.length > 0 && (
            <Column gap="xs">
              {post.metadata.preview.map((point: string, index: number) => (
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
      </Flex>
    </SmartLink>
  );
}
