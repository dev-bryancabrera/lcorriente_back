require('dotenv').config();

const PORT = process.env.PORT || 3001;

const server = require('./server');

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});