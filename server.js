const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const logger = require('./middleware/logger');

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(logger);

// ✅ Test route (must be here)
app.get('/', (req, res) => {
    res.send('Server is working');
});

app.use('/api/slots', require('./routes/slotRoutes'));
app.use('/api/vehicles', require('./routes/vehicleRoutes'));

const PORT = process.env.PORT || 3000;

// ✅ Always last
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));