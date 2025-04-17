"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useGameStore } from "@/lib/store"
import WallPlacement from "./wall-placement"
import GameControls from "./game-controls"
import GameStatus from "./game-status"
import { checkWinCondition, isValidMove } from "@/lib/game-logic"

export default function GameBoard() {
  const {
    gridSize,
    currentPlayer,
    players,
    walls,
    placeWall,
    movePlayer,
    resetGame,
    gameState,
    setGameState,
    wallsRemaining,
    selectedAction,
    setSelectedAction,
  } = useGameStore()

  const [hoveredCell, setHoveredCell] = useState<[number, number] | null>(null)
  const [hoveredWall, setHoveredWall] = useState<{
    x: number
    y: number
    orientation: "horizontal" | "vertical"
  } | null>(null)

  // Check for win condition after each move
  useEffect(() => {
    if (gameState === "playing") {
      const winner = checkWinCondition(players, gridSize)
      if (winner) {
        setGameState("finished")
      }
    }
  }, [players, gridSize, gameState, setGameState])

  // Handle cell click for player movement
  const handleCellClick = (row: number, col: number) => {
    if (gameState !== "playing" || selectedAction !== "move") return

    const playerPosition = players[currentPlayer].position
    // Check if the move is valid (adjacent cell and not blocked by a wall)
    if (
      // Check if it's a valid adjacent cell (up, down, left, right)
      ((Math.abs(row - playerPosition[0]) === 1 && col === playerPosition[1]) ||
        (Math.abs(col - playerPosition[1]) === 1 && row === playerPosition[0])) &&
      isValidMove(playerPosition, [row, col], walls, gridSize)
    ) {
      movePlayer(currentPlayer, [row, col])
    }
  }

  // Handle wall placement
  const handleWallClick = (x: number, y: number, orientation: "horizontal" | "vertical") => {
    if (gameState !== "playing" || selectedAction !== "wall") return

    if (wallsRemaining[currentPlayer] > 0) {
      // Check if there's already a wall at this position
      const wallExists = walls.some((wall) => wall.x === x && wall.y === y && wall.orientation === orientation)

      if (!wallExists) {
        placeWall(x, y, orientation)
      }
    }
  }

  // Render grid cells with improved visual feedback
  const renderGrid = () => {
    const cells = []
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        // Check if this cell contains a player
        const player1Here = players.player1.position[0] === row && players.player1.position[1] === col
        const player2Here = players.player2.position[0] === row && players.player2.position[1] === col
        const isPlayerCell = player1Here || player2Here

        const isValidMoveCell =
          selectedAction === "move" &&
          ((Math.abs(row - players[currentPlayer].position[0]) === 1 && col === players[currentPlayer].position[1]) ||
            (Math.abs(col - players[currentPlayer].position[1]) === 1 && row === players[currentPlayer].position[0])) &&
          isValidMove(players[currentPlayer].position, [row, col], walls, gridSize)

        // Add special styling for starting and ending rows
        const isStartRow = row === gridSize - 1 // Bottom row (Player 1 start)
        const isEndRow = row === 0 // Top row (Player 1 goal)

        cells.push(
          <div
            key={`cell-${row}-${col}`}
            className={`relative border border-slate-200 ${
              isValidMoveCell && !isPlayerCell
                ? "bg-slate-100 cursor-pointer"
                : isStartRow
                  ? "bg-blue-50"
                  : isEndRow
                    ? "bg-red-50"
                    : ""
            }`}
            style={{ gridRow: row + 1, gridColumn: col + 1 }}
            onMouseEnter={() => setHoveredCell([row, col])}
            onMouseLeave={() => setHoveredCell(null)}
            onClick={() => handleCellClick(row, col)}
          >
            {/* Player tokens shown directly in the grid cells */}
            {player1Here && (
              <motion.div
                className="absolute rounded-full shadow-sm"
                style={{
                  backgroundColor: players.player1.color,
                  width: "70%",
                  height: "70%",
                  top: "15%",
                  left: "15%",
                }}
                initial={{ scale: 0 }}
                animate={{
                  scale: 1,
                  boxShadow: currentPlayer === "player1" ? "0 0 8px 2px rgba(0,0,0,0.2)" : "none",
                }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
                layout
              />
            )}
            {player2Here && (
              <motion.div
                className="absolute rounded-full shadow-sm"
                style={{
                  backgroundColor: players.player2.color,
                  width: "70%",
                  height: "70%",
                  top: "15%",
                  left: "15%",
                }}
                initial={{ scale: 0 }}
                animate={{
                  scale: 1,
                  boxShadow: currentPlayer === "player2" ? "0 0 8px 2px rgba(0,0,0,0.2)" : "none",
                }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
                layout
              />
            )}

            {isValidMoveCell && !isPlayerCell && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }} // Reduced opacity for move indicators
                className="absolute inset-0 rounded-full scale-50"
                style={{ backgroundColor: players[currentPlayer].color }}
              />
            )}
          </div>,
        )
      }
    }
    return cells
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
      <GameStatus />

      <div className="relative w-full aspect-square max-w-md mx-auto">
        <div
          className="grid w-full h-full border border-slate-300 rounded-md overflow-hidden shadow-md"
          style={{
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          }}
        >
          {renderGrid()}

          {/* Wall placement overlay */}
          <WallPlacement
            walls={walls}
            gridSize={gridSize}
            hoveredWall={hoveredWall}
            setHoveredWall={setHoveredWall}
            handleWallClick={handleWallClick}
            currentPlayer={currentPlayer}
            players={players}
            selectedAction={selectedAction}
          />
        </div>
      </div>

      <div className="w-full max-w-md mx-auto">
        <GameControls />
      </div>
    </div>
  )
}
