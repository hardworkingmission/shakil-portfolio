import type { MDXComponents } from "mdx/types";
import { headingId } from "@/content/blog";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children, ...props }) => (
      <h2
        id={typeof children === "string" ? headingId(children) : undefined}
        {...props}
      >
        {children}
      </h2>
    ),
    ...components,
  };
}
