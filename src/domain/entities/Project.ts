export interface Project {
  id: string
  label: string
  children?: Project[]
}
