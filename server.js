const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send('Hello RISE Internship! DevSecOps Pipeline is Secure and Running!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});