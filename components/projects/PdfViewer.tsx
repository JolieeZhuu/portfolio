'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

export default function PdfViewer({ fileUrl }: { fileUrl: string }) {
  const [numPages, setNumPages] = useState(0)
  const [scale, setScale] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)

  const scrollRef = useRef<HTMLDivElement>(null)      // the scroll box
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]) // one wrapper per page

  // work out which page is in view
  const updateCurrentPage = useCallback(() => {
    const box = scrollRef.current
    if (!box) return
    const line = box.scrollTop + box.clientHeight / 3   // a line 1/3 down the visible area
    let page = 1
    pageRefs.current.forEach((el, i) => {
      if (el && el.offsetTop <= line) page = i + 1
    })
    setCurrentPage(page)
  }, [])

  // zooming moves the pages around, so recheck afterwards
  useEffect(() => {
    updateCurrentPage()
  }, [scale, numPages, updateCurrentPage])

  const goTo = (page: number) => {
    const target = Math.min(Math.max(page, 1), numPages)
    pageRefs.current[target - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex w-full flex-col items-center">
      {/* Toolbar */}
      <div className="sticky top-4 z-10 mb-4 flex items-center gap-3 bg-neutral-900 px-4 py-2 text-white shadow-md">
        <button
          onClick={() => setScale((s) => Math.max(+(s - 0.2).toFixed(1), 0.4))}
          className="bg-neutral-700 px-2.5 py-1 hover:bg-neutral-600"
          aria-label="Zoom out"
        >
          −
        </button>
        <span className="w-12 text-center text-sm">{Math.round(scale * 100)}%</span>
        <button
          onClick={() => setScale((s) => Math.min(+(s + 0.2).toFixed(1), 3))}
          className="bg-neutral-700 px-2.5 py-1 hover:bg-neutral-600"
          aria-label="Zoom in"
        >
          +
        </button>

        <div className="mx-1 h-4 w-px bg-neutral-600" />

        <button
          onClick={() => goTo(currentPage - 1)}
          disabled={currentPage <= 1}
          className="px-2 py-1 hover:bg-neutral-700 disabled:opacity-40"
          aria-label="Previous page"
        >
          ‹
        </button>
        <span className="min-w-16 text-center text-sm tabular-nums">
          {numPages ? `${currentPage} / ${numPages}` : 'Loading…'}
        </span>
        <button
          onClick={() => goTo(currentPage + 1)}
          disabled={currentPage >= numPages}
          className="px-2 py-1 hover:bg-neutral-700 disabled:opacity-40"
          aria-label="Next page"
        >
          ›
        </button>
      </div>

      {/* Scroll area */}
      <div
        ref={scrollRef}
        onScroll={updateCurrentPage}
        className="relative h-[80vh] w-full max-w-4xl overflow-auto border bg-neutral-100 p-4"
      >
        <Document
          file={fileUrl}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          onLoadError={(err) => console.error('PDF load error:', err)}
          loading={<div className="p-8 text-sm text-neutral-500">Loading PDF…</div>}
          error={<div className="p-8 text-sm text-red-600">Couldn't load the PDF. Check the console.</div>}
          className="mx-auto flex w-fit flex-col gap-4"
        >
          {Array.from({ length: numPages }, (_, i) => (
            <div key={i + 1} ref={(el) => { pageRefs.current[i] = el }}>
              <Page pageNumber={i + 1} scale={scale} className="shadow-md" />
            </div>
          ))}
        </Document>
      </div>
    </div>
  )
}