// const express  = require('express')
// const cors     = require('cors')
// require('dotenv').config()

// const nominationsRouter = require('./routes/nominations')
// const mkiRouter         = require('./routes/mki')
// const mcaRouter         = require('./routes/mca')

// const stateRouter = require('./routes/stateRouter');

// // app.use(express.json());


// const app  = express()
// const PORT = process.env.PORT || 5000

// // ── Middleware ────────────────────────────────────────────────
// app.use(cors({ origin: 'http://localhost:5173' }))
// app.use(express.json())

// // ── Routes ────────────────────────────────────────────────────
// app.use('/api/nominations', nominationsRouter)
// app.use('/api/mki',         mkiRouter)
// app.use('/api/mca',         mcaRouter)
// app.use('/api', stateRouter);

// // ── Health check ──────────────────────────────────────────────
// app.get('/api/health', (_req, res) => {
//   res.json({ status: 'ok', timestamp: new Date().toISOString() })
// })

// // ── 404 fallback ──────────────────────────────────────────────
// app.use((_req, res) => {
//   res.status(404).json({ success: false, message: 'Route not found' })
// })

// // ── Start ─────────────────────────────────────────────────────
// app.listen(PORT, () => {
//   console.log(`✅  CAG API running on http://localhost:${PORT}`)
//   console.log(`    Health: http://localhost:${PORT}/api/health`)
// })



const express  = require('express')
const cors     = require('cors')
require('dotenv').config()

const nominationsRouter = require('./routes/nominations')
const mkiRouter         = require('./routes/mki')
const mcaRouter         = require('./routes/mca')
const statesRouter      = require('./routes/stateRouter')
const designationRouter = require('./routes/designationRouter');



const app  = express()
const PORT = process.env.PORT || 5000

// ── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// ── Routes ────────────────────────────────────────────────────
app.use('/api/nominations', nominationsRouter)
app.use('/api/mki',         mkiRouter)
app.use('/api/mca',         mcaRouter)
app.use('/api/states',      statesRouter)
app.use('/api', designationRouter);

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ── 404 fallback ──────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// ── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  CAG API running on http://localhost:${PORT}`)
  console.log(`    Health: http://localhost:${PORT}/api/health`)
})
