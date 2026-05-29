// designationRouter.js

const express = require('express');
const router = express.Router();
const db = require('../db'); // adjust path if needed

// ======================
// GET ALL DESIGNATIONS
// ======================
router.get('/designations', async (req, res) => {

    const sql = `
        SELECT * 
        FROM designations
        ORDER BY designation_name
    `;

    try {

        const [result] = await db.query(sql);

        res.status(200).json({
            success: true,
            data: result
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: 'Error fetching designations',
            error: err.message
        });

    }

});

// ======================
// GET DESIGNATION BY ID
// ======================
router.get('/designations/:id', async (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT * 
        FROM designations
        WHERE designation_id = ?
    `;

    try {

        const [result] = await db.query(sql, [id]);

        if (result.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Designation not found'
            });

        }

        res.status(200).json({
            success: true,
            data: result[0]
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: 'Error fetching designation',
            error: err.message
        });

    }

});

module.exports = router;