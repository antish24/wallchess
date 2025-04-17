"use client"

import { motion } from "framer-motion"
import { useGameStore } from "@/lib/store"

export default function GameStatus() {
  const { gameState, currentPlayer, players } = useGameStore()

  if (gameState !== "finished") return null

  const winner = currentPlayer === "player1" ? "player2" : "player1"
  const winnerName = winner === "player1" ? "Player 1" : "Player 2"
  const winnerColor = players[winner].color

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-lg p-4 text-center w-full"
    >
      <h2 className="text-xl font-bold mb-2">Game Over!</h2>
      <p className="text-lg">
        <span className="font-bold" style={{ color: winnerColor }}>
          {winnerName}
        </span>{" "}
        wins!
      </p>
    </motion.div>
  )
}
