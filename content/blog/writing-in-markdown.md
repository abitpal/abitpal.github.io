---
title: "Writing posts in Markdown"
publishedAt: "2026-05-06"
summary: "Posts now live in plain .md files inside content/blog."
---

This blog is now driven by regular Markdown files.

## How to add a new post

1. Copy `content/blog/_template.md`.
2. Rename it to the slug you want in the URL, for example `my-second-post.md`.
3. Update the frontmatter at the top of the file.
4. Write the post body with normal Markdown.

Code blocks work too:

```ts
export function helloBlog() {
  return 'Markdown is wired up.'
}
```
