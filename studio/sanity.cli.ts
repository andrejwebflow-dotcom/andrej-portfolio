import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: '0yegj2x0',
    dataset: 'production',
  },
  // `studioHost` (the *.sanity.studio address) is set in phase 7, before `sanity deploy`.
});
