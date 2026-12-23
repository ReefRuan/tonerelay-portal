# ToneRelay Guide

## Tool introduction

### Let your agent cull and grade photos in Lightroom

ToneRelay connects your agent to Lightroom Classic on your computer. Describe an edit and see the result in chat.

## Editing examples

You can also download a style pack from the gallery and share its references and instructions with your agent.

<!-- comparison-content:start -->
```json
{
  "note": "Examples come from the author’s Lightroom sessions and chats.",
  "sceneEntries": [
    {
      "name": "Browse",
      "prompt": "Show my selected photo."
    },
    {
      "name": "Cull",
      "prompt": "Rate by composition. Keep existing ratings."
    },
    {
      "name": "Match color",
      "prompt": "Match this reference. Keep skin tones natural."
    }
  ],
  "shots": {
    "sliders": {
      "alt": "A mountain photo in Lightroom Classic’s Develop module, with color-adjustment sliders on the right",
      "caption": "Develop settings"
    },
    "masks": {
      "alt": "A mountain photo and the mask-adjustment panel in Lightroom Classic",
      "caption": "Local mask"
    },
    "landscape": {
      "alt": "A grassy landscape photo and the Develop settings panel in Lightroom Classic",
      "caption": "Edited preview"
    },
    "refine": {
      "alt": "Agent conversation screenshot: after seeing the first version, the user asks for overly dark shadows to be lifted and the color tone checked; the Agent returns a second version",
      "caption": "Second edit"
    },
    "loupe": {
      "alt": "Lightroom Classic’s Loupe view and bottom filmstrip, browsing photos one at a time",
      "caption": "Inspect details"
    },
    "grid": {
      "alt": "Thumbnails of a set of portrait photos in Lightroom Classic’s Catalog grid",
      "caption": "Grid view"
    },
    "compare": {
      "alt": "Two portrait photos displayed side by side in Lightroom Classic’s Compare view",
      "caption": "Side-by-side comparison"
    },
    "rating": {
      "alt": "Agent conversation screenshot: each photo in a set is rated, a star-rating distribution is returned, and the ratings are written back to the Catalog",
      "caption": "Ratings breakdown"
    },
    "color": {
      "alt": "Agent conversation screenshot: the user provides nine reference images and an editing goal; the Agent chooses references according to each photo’s lighting, gives 14 photos a rich color treatment, and returns rendered previews for each",
      "caption": "9 references, 14 edits"
    },
    "mask": {
      "alt": "Agent conversation screenshot: the user asks for separate adjustments to the person and overall image; the Agent uses global settings and a subject mask, returning original-versus-virtual-copy comparisons and actual parameter readbacks",
      "caption": "Portrait lighting before and after"
    }
  },
  "first": {
    "number": "01",
    "label": "Conversational editing",
    "title": "Refine each preview in chat",
    "description": "Describe the look you want. Your agent edits a virtual copy and keeps the original intact.",
    "beforeLabel": "Lightroom",
    "beforeTitle": "Adjust sliders and masks",
    "afterLabel": "Chat",
    "afterTitle": "Review and refine"
  },
  "batch": {
    "number": "02",
    "label": "Batch culling",
    "title": "Rate and flag photos your way",
    "description": "Your agent reviews each shot and saves the ratings and flags in Lightroom.",
    "beforeLabel": "Lightroom",
    "beforeTitle": "Browse and compare",
    "afterLabel": "Chat",
    "afterTitle": "Review ratings"
  },
  "computer": {
    "number": "03",
    "label": "Local light",
    "title": "Let your agent paint masks in Lightroom",
    "description": "Lighten hair and shoulders with a brush. Adjust its size, feather and flow.",
    "beforeLabel": "Subject mask",
    "beforeTitle": "Brighten the subject and keep background detail",
    "afterLabel": "Color matching",
    "afterTitle": "Choose a reference for the light in each shot"
  }
}
```
<!-- comparison-content:end -->
