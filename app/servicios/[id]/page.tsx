import { Suspense } from 'react'
import { ServicePageContent } from '../_components/service-page-content'
import { LoadingSkeleton } from '../_components/loading-skeleton'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ServicePage({ params }: PageProps) {
  const { id } = await params
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <ServicePageContent id={id} />
    </Suspense>
  )
}

export async function generateStaticParams() {
  // Le damos un par de IDs falsos para que Next.js compile feliz
  return [{ id: '1' }, { id: '2' }, { id: 'test' }];
}