---
title: '[Sample post]'
date: 2026-11-27
summary: '[One-line summary]'
photo: ./example.svg
draft: true
---

[This draft shows what a post can contain. It appears in local preview but not on the published site.]

## Math

[Inline math such as $E = mc^2$ sits in a sentence. Display math gets its own block:]

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

## Images

[Keep images in the post's folder and link to them with a relative path.]

![\[A placeholder graphic\]](./example.svg)

## Video

[Put short clips in `public/media/`:]

<video controls preload="metadata" src="/media/sample.mp4"></video>

[For longer videos, upload to YouTube and paste this, replacing `VIDEO_ID`:]

```html
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="[Describe the video]" allowfullscreen></iframe>
```

## Code

```python
def energy(mass, c=299_792_458):
    return mass * c**2
```
