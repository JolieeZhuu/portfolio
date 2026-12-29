'use client'
import dynamic from 'next/dynamic'

const PdfViewerClient = dynamic(() => import('@/components/projects/PdfViewer'), {
  ssr: false,
  loading: () => <p className="p-8 text-sm text-neutral-500">Loading viewer…</p>,
})

export default PdfViewerClient