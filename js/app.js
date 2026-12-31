import { SUPABASE_CONFIG } from './config.js';
export function getBasePath() {
  const segs = window.location.pathname.split('/').filter(Boolean);
  return segs.length > 0 && !window.location.pathname.endsWith('.html') ? '/' + segs[0] : '';
}
console.log('School Portal CMS Supabase ready', SUPABASE_CONFIG.buckets);
