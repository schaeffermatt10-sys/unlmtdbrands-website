// Preview deploys describe their own URL even when production has a custom domain.
const previewUrl = process.env.CONTEXT === 'deploy-preview' || process.env.CONTEXT === 'branch-deploy'
  ? process.env.DEPLOY_PRIME_URL
  : undefined;

export const siteUrl = new URL(
  previewUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    'http://localhost:4028'
);
