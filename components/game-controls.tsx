"use client"

import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"

export default function GameControls() {
  const { resetGame, gameState, currentPlayer, players, wallsRemaining, selectedAction, setSelectedAction } =
    useGameStore()

  return (
    <div className="w-full flex flex-col gap-4 p-2">
      <div className="flex justify-center items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: players.player1.color }} />
          <span className="text-sm font-medium">Walls: {wallsRemaining.player1}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: players.player2.color }} />
          <span className="text-sm font-medium">Walls: {wallsRemaining.player2}</span>
        </div>
      </div>

      {gameState === "playing" && (
        <div className="flex flex-col gap-2">
          <div className="flex justify-center items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: players[currentPlayer].color }} />
            <span className="font-medium">{currentPlayer === "player1" ? "Player 1" : "Player 2"}'s turn</span>
          </div>

          <div className="flex justify-center gap-2">
            <Button
              variant={selectedAction === "move" ? "default" : "outline"}
              onClick={() => setSelectedAction("move")}
              className="flex-1"
              size="sm"
            >
              Move Token
            </Button>
            <Button
              variant={selectedAction === "wall" ? "default" : "outline"}
              onClick={() => setSelectedAction("wall")}
              className="flex-1"
              size="sm"
              disabled={wallsRemaining[currentPlayer] <= 0}
            >
              Place Wall ({wallsRemaining[currentPlayer]})
            </Button>
          </div>
        </div>
      )}

      {gameState === "finished" && (
        <Button onClick={resetGame} className="mt-2">
          Play Again
        </Button>
      )}
    </div>
  )
}
