import GameBoard from "@/components/game-board"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2 text-center">Wall Chess Maze</h1>
        <p className="text-slate-600 mb-6 md:mb-8 text-center max-w-md mx-auto text-sm md:text-base">
          A strategic maze-building game where players outmaneuver each other to reach the opposite side
        </p>
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
          <GameBoard />
        </div>
      </div>
    </main>
  )
}
