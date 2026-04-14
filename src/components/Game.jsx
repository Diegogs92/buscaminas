import { useState, useEffect, useCallback } from 'react'
import Board from './Board'
import Header from './Header'
import Modal from './Modal'
import { createBoard, revealCell, flagCell, checkWin } from '../utils/gameLogic'
import './Game.css'

const DIFFICULTIES = {
  beginner: { rows: 9, cols: 9, mines: 10, label: 'Principiante' },
  intermediate: { rows: 16, cols: 16, mines: 40, label: 'Intermedio' },
  expert: { rows: 16, cols: 30, mines: 99, label: 'Experto' },
}

export default function Game() {
  const [difficulty, setDifficulty] = useState('beginner')
  const [board, setBoard] = useState(null)
  const [gameState, setGameState] = useState('idle') // idle, playing, won, lost
  const [minesLeft, setMinesLeft] = useState(DIFFICULTIES.beginner.mines)
  const [time, setTime] = useState(0)
  const [firstClick, setFirstClick] = useState(true)

  const config = DIFFICULTIES[difficulty]

  const initGame = useCallback((diff = difficulty) => {
    const cfg = DIFFICULTIES[diff]
    const newBoard = createBoard(cfg.rows, cfg.cols, cfg.mines)
    setBoard(newBoard)
    setGameState('idle')
    setMinesLeft(cfg.mines)
    setTime(0)
    setFirstClick(true)
  }, [difficulty])

  useEffect(() => {
    initGame()
  }, [])

  useEffect(() => {
    let interval
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTime(t => Math.min(t + 1, 999))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [gameState])

  const handleCellClick = (row, col) => {
    if (gameState === 'won' || gameState === 'lost') return
    if (board[row][col].flagged || board[row][col].revealed) return

    if (firstClick) {
      setFirstClick(false)
      setGameState('playing')
    }

    const { newBoard, hitMine } = revealCell(board, row, col, config.rows, config.cols)

    if (hitMine) {
      // Reveal all mines
      const finalBoard = newBoard.map(r =>
        r.map(c => c.mine ? { ...c, revealed: true } : c)
      )
      finalBoard[row][col] = { ...finalBoard[row][col], detonated: true }
      setBoard(finalBoard)
      setGameState('lost')
    } else {
      const won = checkWin(newBoard)
      setBoard(newBoard)
      if (won) setGameState('won')
    }
  }

  const handleCellRightClick = (e, row, col) => {
    e.preventDefault()
    if (gameState === 'won' || gameState === 'lost') return
    if (board[row][col].revealed) return

    const newBoard = flagCell(board, row, col)
    setBoard(newBoard)

    const flagCount = newBoard.flat().filter(c => c.flagged).length
    setMinesLeft(config.mines - flagCount)
  }

  const handleDifficultyChange = (diff) => {
    setDifficulty(diff)
    initGame(diff)
  }

  return (
    <div className="game">
      <h1 className="game-title">
        <span className="bomb-icon">💣</span>
        Buscaminas
      </h1>

      <div className="difficulty-bar">
        {Object.entries(DIFFICULTIES).map(([key, val]) => (
          <button
            key={key}
            className={`diff-btn ${difficulty === key ? 'active' : ''}`}
            onClick={() => handleDifficultyChange(key)}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="game-container">
        <Header
          minesLeft={minesLeft}
          time={time}
          gameState={gameState}
          onReset={() => initGame()}
        />
        {board && (
          <Board
            board={board}
            onCellClick={handleCellClick}
            onCellRightClick={handleCellRightClick}
            gameState={gameState}
          />
        )}
      </div>

      {(gameState === 'won' || gameState === 'lost') && (
        <Modal
          won={gameState === 'won'}
          time={time}
          onRestart={() => initGame()}
        />
      )}
    </div>
  )
}
