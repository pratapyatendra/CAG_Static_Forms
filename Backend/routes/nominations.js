const express = require('express')
const router  = express.Router()
const db      = require('../db')

function validateNomination(body) {
  const { state, employee_name, designation, email, mobile } = body
  const errors = []
  if (!state?.trim())         errors.push('state is required')
  if (!employee_name?.trim()) errors.push('employee_name is required')
  if (!['DA','DAO','SDA'].includes(designation))
                              errors.push('designation must be DA, DAO, or SDA')
  if (!email?.trim())         errors.push('email is required')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                              errors.push('email is invalid')
  if (!mobile?.trim())        errors.push('mobile is required')
  return errors
}

// POST /api/nominations
router.post('/', async (req, res) => {
  const errors = validateNomination(req.body)
  if (errors.length) return res.status(400).json({ success: false, errors })

  const { state, employee_name, designation, email, mobile } = req.body
  try {
    const [result] = await db.execute(
      `INSERT INTO nominations (state, employee_name, designation, email, mobile)
       VALUES (?, ?, ?, ?, ?)`,
      [state.trim(), employee_name.trim(), designation, email.trim(), mobile.trim()]
    )
    return res.status(201).json({ success: true, message: 'Nomination submitted successfully', id: result.insertId })
  } catch (err) {
    console.error('nominations POST error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

// GET /api/nominations
router.get('/', async (_req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT id, state, employee_name, designation, email, mobile, created_at
       FROM nominations ORDER BY created_at DESC`
    )
    return res.json({ success: true, data: rows })
  } catch (err) {
    console.error('nominations GET error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

// DELETE /api/nominations/:id
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.execute('DELETE FROM nominations WHERE id = ?', [req.params.id])
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Record not found' })
    return res.json({ success: true, message: 'Record deleted' })
  } catch (err) {
    console.error('nominations DELETE error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

module.exports = router
