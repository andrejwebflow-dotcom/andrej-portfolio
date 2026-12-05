import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: '0yegj2x0',
    dataset: 'production',
  },
  // Where `npm run deploy` publishes the Studio: https://andrej-portfolio.sanity.studio
  studioHost: 'andrej-portfolio',
  deployment: {
    appId: 'gnwdcu0ttho7fr705nw1qh7p',
  },
});
