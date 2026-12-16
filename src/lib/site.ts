export const REPO = 'teo3670/aueb-hub';
export const REPO_URL = `https://github.com/${REPO}`;
export const formUrl = (form: 'member' | 'opening' | 'project') => `${REPO_URL}/issues/new?template=${form}.yml`;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const path = (p: string) => `${base}${p}`;
