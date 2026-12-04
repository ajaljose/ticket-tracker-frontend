export interface SampleState {
  id?: string
  title: string
}

export type BreadcrumbItem = {
  label: string
  path?: string
}

export type BreadcrumbContext = {
  setBreadcrumbs: (items: BreadcrumbItem[] | null) => void
}
