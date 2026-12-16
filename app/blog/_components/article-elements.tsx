import type { ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { externalLinkProps } from "@/lib/site-config";
import styles from "./prose.module.css";

function ArticleLink({ href = "", children, ...props }: ComponentProps<"a">) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return <Link href={href}>{children}</Link>;
  }
  return (
    <a href={href} {...externalLinkProps} {...props}>
      {children}
    </a>
  );
}

export function ArticleImage({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure className={styles.figure}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        quality={90}
        sizes="(min-width: 768px) 720px, 100vw"
        className={styles.figureImage}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export const articleElements: MDXComponents = {
  a: ArticleLink,
  table: (props) => (
    <div className={styles.tableWrap}>
      <table {...props} />
    </div>
  ),
  ArticleImage,
};
