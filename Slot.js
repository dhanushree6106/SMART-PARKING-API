const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({

    slotNumber: Number,

    isOccupied: { type: Boolean, default: false }

});

module.exports = mongoose.model('Slot', slotSchema);