const express = require('express');

const router = express.Router();

const Vehicle = require('../models/Vehicle');

const Slot = require('../models/Slot');

// Vehicle Entry

router.post('/entry', async (req, res) => {

    const { numberPlate } = req.body;

    const slot = await Slot.findOne({ isOccupied: false });

    if (!slot) return res.status(400).json({ message: "No slots available" });

    slot.isOccupied = true;

    await slot.save();

    const vehicle = new Vehicle({

        numberPlate,

        slot: slot._id,

        entryTime: new Date()

    });

    await vehicle.save();

    res.json({ message: "Vehicle parked", vehicle });

});

// Vehicle Exit

router.post('/exit/:numberPlate', async (req, res) => {

    const vehicle = await Vehicle.findOne({

        numberPlate: req.params.numberPlate,

        exitTime: null

    }).populate('slot');

    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    vehicle.exitTime = new Date();

    await vehicle.save();

    const slot = await Slot.findById(vehicle.slot._id);

    slot.isOccupied = false;

    await slot.save();

    res.json({ message: "Vehicle exited", vehicle });

});

// Get parked vehicles

router.get('/', async (req, res) => {

    const vehicles = await Vehicle.find({ exitTime: null }).populate('slot');

    res.json(vehicles);

});

module.exports = router;