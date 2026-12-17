import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyCodeButton({ code }: { code: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch (error) {
      console.error('Clipboard copy failed', error);
      setStatus('error');
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 3000);
  }
  return (
    <button className="copy-button" onClick={() => void copy()} aria-label={status === 'error' ? 'Copy failed. Select and copy the code manually.' : 'Copy code'}>
      {status === 'copied' ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{status === 'copied' ? 'Copied!' : status === 'error' ? 'Copy failed' : 'Copy'}</span>
    </button>
  );
}
