---
title: "Your post title here"
description: "One or two sentences shown on the blog list and in search results."
tags: [learning, python]
---

<!--
  HOW TO PUBLISH A POST
  1. Copy this file into the _posts folder.
  2. Rename it to: YEAR-MONTH-DAY-short-title.md
     e.g. 2027-01-20-my-first-iot-sensor.md
  3. Change the title, description and tags above.
  4. Write your post below, then upload or commit it to GitHub.
  Files in this _drafts folder are never published.
-->

Start with a sentence or two that says what this post is about.

## A section heading

Normal paragraphs are just text. Leave a blank line between paragraphs.

- Bullet points start with a dash
- **Bold** uses two stars, *italic* uses one
- Links look like [this](https://example.com)

1. Numbered lists
2. work like this

> A quote or key takeaway goes after a ">" sign.

Code goes between three backticks:

```python
reading = 23.4
print(f"Sensor reading: {reading} °C")
```

To add an image, put it in the `assets/img/` folder and write
(copy this line exactly, changing only the description and file name):

![Short description of the image]({{ '/assets/img/your-image.jpg' | relative_url }})

The same pattern works for links to your own pages, e.g.
[my projects]({{ '/projects/' | relative_url }}).
