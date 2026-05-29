const express = require('express')
const router  = express.Router()
const db      = require('../db')

function validateMCA(body) {
  const { due_date, alloc_date } = body
  const errors = []
  if (!due_date)   errors.push('due_date is required')
  if (!alloc_date) errors.push('alloc_date is required')
  if (due_date && isNaN(Date.parse(due_date)))     errors.push('due_date is not valid')
  if (alloc_date && isNaN(Date.parse(alloc_date))) errors.push('alloc_date is not valid')
  return errors
}

// POST /api/mca
router.post('/', async (req, res) => {
  const errors = validateMCA(req.body)
  if (errors.length) return res.status(400).json({ success: false, errors })

  const { due_date, alloc_date, comment } = req.body
  try {
    const [result] = await db.execute(
      `INSERT INTO mca (due_date, alloc_date, comment) VALUES (?, ?, ?)`,
      [due_date, alloc_date, comment?.trim() || null]
    )
    return res.status(201).json({ success: true, message: 'MCA submitted successfully', id: result.insertId })
  } catch (err) {
    console.error('mca POST error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

// GET /api/mca
router.get('/', async (_req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT id, due_date, alloc_date, comment, created_at FROM mca ORDER BY created_at DESC`
    )
    return res.json({ success: true, data: rows })
  } catch (err) {
    console.error('mca GET error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

// DELETE /api/mca/:id
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.execute('DELETE FROM mca WHERE id = ?', [req.params.id])
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Record not found' })
    return res.json({ success: true, message: 'Record deleted' })
  } catch (err) {
    console.error('mca DELETE error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

module.exports = router
