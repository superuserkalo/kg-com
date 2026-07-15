import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import NextImage, { type ImageProps } from "next/image";

const components = {
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a className="article-link" {...props} />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="article-h2" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="article-h3" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="article-p" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="article-list" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="article-list article-list-numbered" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="article-quote" {...props} />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code className={className ?? "inline-code"} {...props} />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre className="code-block" {...props} />
  ),
  Image: (props: ImageProps) => (
    <NextImage className="article-img" {...props} />
  ),
  figure: (props: ComponentPropsWithoutRef<"figure">) => (
    <figure className="article-figure" {...props} />
  ),
  figcaption: (props: ComponentPropsWithoutRef<"figcaption">) => (
    <figcaption className="article-figcaption" {...props} />
  ),
} satisfies MDXComponents;

export function useMDXComponents(overrides: MDXComponents): MDXComponents {
  return {
    ...components,
    ...overrides,
  };
}
