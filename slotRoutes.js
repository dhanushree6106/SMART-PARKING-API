const express = require('express');

const router = express.Router();

const Slot = require('../models/Slot');

// Initialize slots

router.post('/init', async (req, res) => {

    const { totalSlots } = req.body;

    let slots = [];

    for (let i = 1; i <= totalSlots; i++) {

        slots.push({ slotNumber: i });

    }

    await Slot.insertMany(slots);

    res.json({ message: "Slots created" });

});

// Get all slots

router.get('/', async (req, res) => {

    const slots = await Slot.find();

    res.json(slots);

});

module.exports = router;