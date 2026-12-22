---
title: "Demo 1"
ring: assess
quadrant: methods-and-patterns
tags: [coding]
restricted: true
repos:
  - name: owner/repo-name
    url: https://github.com/owner/repo-name
    version: "2.13"
  - name: owner/repo-name-2
    url: https://github.com/owner/repo-name-2
    version: "2.13"
    versions:
      - "2.13"
      - "2.11"
      - "2.12"
---

This is a demo entry. It is used to show how a radar item is written in Markdown format. The meta header is used to define the attributes of the item. The content of the file is used as the description of the item.

```tsx
// code higlighting works too
const var = 'Hello World!'
console.log(var)
```
