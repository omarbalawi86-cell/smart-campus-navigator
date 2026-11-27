import { LoadingState } from '@/components/ui/LoadingState';

export default function GlobalLoading() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl items-center justify-center p-6">
      <LoadingState />
    </div>
  );
}
