/**
 * Safe clipboard copy utility with fallback for non-secure contexts (HTTP / LAN IPs)
 * Works seamlessly on desktop and mobile browsers even without HTTPS.
 */
export const copyTextToClipboard = (text: string): boolean => {
  if (typeof window === 'undefined') return false;

  // 1. Try modern navigator.clipboard if available (HTTPS / localhost)
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      navigator.clipboard.writeText(text).catch(() => {
        fallbackCopy(text);
      });
      return true;
    } catch {
      return fallbackCopy(text);
    }
  }

  // 2. Fallback for HTTP / LAN IP access (e.g. 10.81.135.159)
  return fallbackCopy(text);
};

const fallbackCopy = (text: string): boolean => {
  if (typeof document === 'undefined') return false;
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    textArea.style.top = '0';
    textArea.style.opacity = '0';
    textArea.setAttribute('readonly', '');
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.warn('Fallback copy error:', err);
    return false;
  }
};
