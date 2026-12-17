import { LoaderCircle } from 'lucide-react';

export function LoadingState({ label = 'Loading tutorials...' }: { label?: string }) {
  return <div className="state-panel" role="status"><LoaderCircle className="spin" size={26} /><p>{label}</p></div>;
}
