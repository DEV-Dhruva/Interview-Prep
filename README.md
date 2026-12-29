# NET Full Stack Developer Interview

Topic-wise interview questions and answers by **Dhruva**, presented with Astro and Starlight.

## Run locally

1. Install Node.js 22 or newer.
2. Install the project dependencies with `npm install`.
3. Start the local preview with `npm run dev`.
4. Create a production build with `npm run build`.

The question bank is in `dotnet_full_stack_interview_questions.md`. Topic answer pages are in `src/content/docs/topics/`; add new pages there to include them in the sidebar and search. Give each question heading a unique `<span data-study-id="topic-001"></span>` marker to preserve completion when its wording or position changes.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the Astro site and deploys the `dist/` folder. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
