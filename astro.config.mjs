import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const githubPagesBase = process.env.GITHUB_ACTIONS ? '/Interview-Prep' : '';

export default defineConfig({
  site: 'https://dev-dhruva.github.io',
  base: githubPagesBase || '/',
  integrations: [
    starlight({
      title: 'Interview Prep',
      description: 'Topic-wise interview questions and answers by Dhruva.',
      defaultLocale: 'root',
      sidebar: [
        {
          label: 'Interview topics',
          items: [{ autogenerate: { directory: 'topics' } }],
        },
      ],
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'script',
          attrs: {
            src: `${githubPagesBase}/scripts/study-controls.js`,
            defer: true,
            'data-base': githubPagesBase,
          },
        },
      ],
    }),
  ],
});
