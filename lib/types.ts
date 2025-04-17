export interface Player {
  id: string
  position: [number, number]
  color: string
}

export interface Wall {
  x: number
  y: number
  orientation: "horizontal" | "vertical"
  color: string
}
