import Spinner from '@/components/atoms/Spinner'

interface LoadingProps {
  message?: string
}

export default function Loading({ message = 'Caricamento...' }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <Spinner size="lg" />
      <p className="text-sm text-neutral-500">{message}</p>
    </div>
  )
}
