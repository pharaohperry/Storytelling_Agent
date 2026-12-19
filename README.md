# AI Story Generator (Storytelling Agent)

**Honours Project, CSI 4900, University of Ottawa (Fall 2025). Grade: A**

A browser-based web app that turns a one-line story idea into a full story world. You type a seed such as *"A librarian finds a book that writes itself"*, and the app uses OpenAI's GPT and DALL-E APIs to generate characters, a three-act plot, world-building and matching artwork. You can then refine the story in conversation and export it.

**Demo videos:** [youtube.com/@mekhiperry1548](https://www.youtube.com/@mekhiperry1548)

## Features

- **Story expansion:** generates characters (traits, backstories, goals), a beginning-middle-end plot arc, and world-building (locations, societies, rules) from a single sentence.
- **Generated artwork:** DALL-E 3 creates concept art of the world, a portrait for each character, and a mood board for the story's tone.
- **Conversational refinement:** ask for changes such as "make the hero older" or "add a futuristic city". The app remembers earlier requests and updates the whole story.
- **Export:** download the finished story as a formatted PDF with embedded images, or as Markdown.

## Tech stack

| Part | Tool |
| --- | --- |
| Frontend | HTML, CSS, vanilla JavaScript (no framework, no backend) |
| Text generation | OpenAI Chat Completions API (GPT-3.5 Turbo) |
| Image generation | OpenAI DALL-E 3 API |
| PDF export | jsPDF |

## Run it locally

1. Clone this repo and open `index.html` in a browser.
2. Enter your own OpenAI API key when prompted. It is saved only in your browser's localStorage and sent only to OpenAI.
3. Type a story seed and click **Expand Story**.

## Author

Mekhi Perry · [LinkedIn](https://linkedin.com/in/mekhi-perry-664280264) · [GitHub](https://github.com/pharaohperry)
