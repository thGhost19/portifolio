import { useCallback, useState } from 'react';

export function useCopyToClipboard(resetDelayMs = 2400) {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }

        setCopiedText(text);
        window.setTimeout(() => {
          setCopiedText((prev) => (prev === text ? null : prev));
        }, resetDelayMs);

        return true;
      } catch {
        return false;
      }
    },
    [resetDelayMs],
  );

  return { copiedText, copy };
}
