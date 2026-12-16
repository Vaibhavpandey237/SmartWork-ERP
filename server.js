const path = require('path');
const dotenv = require('dotenv');

// Load backend/.env when running from repository root
dotenv.config({ path: path.join(__dirname, 'backend', '.env') });

module.exports = require('./backend/server.js');
