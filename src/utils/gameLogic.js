export function createBoard(rows, cols, mines) {
  // Create empty board
  const board = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      row: r, col: c,
      mine: false, revealed: false, flagged: false,
      count: 0, detonated: false,
    }))
  )

  // Place mines randomly
  let placed = 0
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows)
    const c = Math.floor(Math.random() * cols)
    if (!board[r][c].mine) {
      board[r][c].mine = true
      placed++
    }
  }

  // Calculate adjacent counts
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!board[r][c].mine) {
        board[r][c].count = countAdjacentMines(board, r, c, rows, cols)
      }
    }
  }

  return board
}

function countAdjacentMines(board, row, col, rows, cols) {
  let count = 0
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue
      const nr = row + dr
      const nc = col + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].mine) {
        count++
      }
    }
  }
  return count
}

export function revealCell(board, row, col, rows, cols) {
  const newBoard = board.map(r => r.map(c => ({ ...c })))

  if (newBoard[row][col].mine) {
    newBoard[row][col].revealed = true
    return { newBoard, hitMine: true }
  }

  // BFS flood fill for empty cells
  const queue = [[row, col]]
  const visited = new Set()

  while (queue.length > 0) {
    const [r, c] = queue.shift()
    const key = `${r},${c}`
    if (visited.has(key)) continue
    visited.add(key)

    if (r < 0 || r >= rows || c < 0 || c >= cols) continue
    if (newBoard[r][c].revealed || newBoard[r][c].flagged || newBoard[r][c].mine) continue

    newBoard[r][c].revealed = true

    if (newBoard[r][c].count === 0) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue
          queue.push([r + dr, c + dc])
        }
      }
    }
  }

  return { newBoard, hitMine: false }
}

export function flagCell(board, row, col) {
  return board.map((r, ri) =>
    r.map((c, ci) =>
      ri === row && ci === col
        ? { ...c, flagged: !c.flagged }
        : c
    )
  )
}

export function checkWin(board) {
  return board.every(row =>
    row.every(cell => cell.mine ? !cell.revealed : cell.revealed)
  )
}
