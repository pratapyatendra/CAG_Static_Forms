// // // staterouter.js

// // const express = require('express');
// // const router = express.Router();
// // const db      = require('../db') // adjust path according to your project

// // // GET All States API
// // router.get('/states', (req, res) => {

// //     const sql = 'SELECT * FROM states ORDER BY state_name';

// //     db.query(sql, (err, result) => {
// //         if (err) {
// //             return res.status(500).json({
// //                 success: false,
// //                 message: 'Error fetching states',
// //                 error: err
// //             });
// //         }

// //         res.status(200).json({
// //             success: true,
// //             data: result
// //         });
// //     });
// // });

// // module.exports = router;


// const express = require('express');
// const router = express.Router();
// const db = require('../db'); // adjust path if needed

// // GET All States API
// router.get('/states', async (req, res) => {

//     const sql = 'SELECT * FROM states ORDER BY state_name';

//     try {

//         const [result] = await db.query(sql);

//         res.status(200).json({
//             success: true,
//             data: result
//         });

//     } catch (err) {

//         res.status(500).json({
//             success: false,
//             message: 'Error fetching states',
//             error: err.message
//         });

//     }

// });

// module.exports = router;


const express = require('express')
const router  = express.Router()
const db      = require('../db')

// GET /api/states
// Returns list of state names
// Supports both a 'states' table in DB or a static fallback
router.get('/', async (_req, res) => {
  try {
    // Option A: fetch from a 'states' table if it exists
    // const [rows] = await db.execute('SELECT name FROM states ORDER BY name ASC')
    // return res.json({ success: true, data: rows.map(r => r.name) })

    // Option B: static list (use this if you don't have a states table)
    const states = [
      'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
      'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
      'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
      'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
      'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
    ]
    return res.json({ success: true, data: states })
  } catch (err) {
    console.error('states GET error:', err)
    return res.status(500).json({ success: false, message: 'Server error' })
  }
})

module.exports = router
