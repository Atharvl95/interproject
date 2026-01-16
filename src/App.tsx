import { useEffect, useRef, useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { OverlayPanel } from 'primereact/overlaypanel'
import { Button } from 'primereact/button'
import { InputNumber } from 'primereact/inputnumber'

type Artwork = {
  id: number
  title: string
  place_of_origin: string
  artist_display: string
  inscriptions: string
  date_start: number
  date_end: number
}

function App() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [deselectedIds, setDeselectedIds] = useState<Set<number>>(new Set())
  const [totalRecords, setTotalRecords] = useState(0)
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [selectCount, setSelectCount] = useState<number | null>(null)
  const rows = 12
  const overlayRef = useRef<OverlayPanel>(null)

  const fetchArtworks = (pageNumber: number) => {
    setLoading(true)
    fetch(`https://api.artic.edu/api/v1/artworks?page=${pageNumber}`)
      .then(res => res.json())
      .then(data => {
        setArtworks(data.data)
        setTotalRecords(data.pagination.total)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchArtworks(1)
  }, [])

  const onPageChange = (event: any) => {
    const newPage = event.page ?? 0
    setPage(newPage)
    fetchArtworks(newPage + 1)
  }

  const currentPageSelection = artworks.filter(
    a => selectedIds.has(a.id) && !deselectedIds.has(a.id)
  )

  const onSelectionChange = (event: any) => {
    const selectedOnPage: Artwork[] = event.value || []
    const newSelectedIds = new Set(selectedIds)
    const newDeselectedIds = new Set(deselectedIds)

    artworks.forEach(artwork => {
      const isSelected = selectedOnPage.some(a => a.id === artwork.id)
      if (isSelected) {
        newSelectedIds.add(artwork.id)
        newDeselectedIds.delete(artwork.id)
      } else {
        if (newSelectedIds.has(artwork.id)) {
          newDeselectedIds.add(artwork.id)
        }
      }
    })

    setSelectedIds(newSelectedIds)
    setDeselectedIds(newDeselectedIds)
  }

  const applyCustomSelection = () => {
    if (!selectCount || selectCount <= 0) {
      overlayRef.current?.hide()
      return
    }

    const count = Math.min(selectCount, artworks.length)
    const newSelectedIds = new Set(selectedIds)
    const newDeselectedIds = new Set(deselectedIds)

    for (let i = 0; i < count; i++) {
      newSelectedIds.add(artworks[i].id)
      newDeselectedIds.delete(artworks[i].id)
    }

    setSelectedIds(newSelectedIds)
    setDeselectedIds(newDeselectedIds)
    setSelectCount(null)
    overlayRef.current?.hide()
  }

  return (
    <div style={{ padding: '2rem' }}>
      <Button
        label="Custom Select"
        onClick={e => overlayRef.current?.toggle(e)}
        style={{ marginBottom: '1rem' }}
      />

      <OverlayPanel ref={overlayRef}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <InputNumber
            value={selectCount}
            onValueChange={e => setSelectCount(e.value ?? null)}
            placeholder="Rows"
          />
          <Button label="Apply" onClick={applyCustomSelection} />
        </div>
      </OverlayPanel>

      <DataTable
  value={artworks}
  paginator
  lazy
  first={page * rows}
  rows={rows}
  totalRecords={totalRecords}
  loading={loading}
  dataKey="id"
  selection={currentPageSelection}
  onSelectionChange={onSelectionChange}
  onPage={onPageChange}
  selectionMode="multiple"
>


        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place of Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
    </div>
  )
}

export default App
