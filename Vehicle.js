const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({

    numberPlate: String,

    slot: { type: mongoose.Schema.Types.ObjectId, ref: 'Slot' },

    entryTime: Date,

    exitTime: Date

});

module.exports = mongoose.model('Vehicle', vehicleSchema);