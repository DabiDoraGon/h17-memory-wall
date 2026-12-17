export function isSafeGoogleFormsUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    if (parsed.hostname === 'forms.gle') {
      return parsed.pathname.length > 1;
    }
    return parsed.hostname === 'docs.google.com' && parsed.pathname.startsWith('/forms/');
  } catch {
    return false;
  }
}
