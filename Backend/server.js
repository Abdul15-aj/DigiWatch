const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

/**
 * 1. Serve DigitalWatch Image Sequence Sequence
 * Step up one directory level ('..') out of Backend, then target 'DigitalWatch'.
 * This maps the browser's "../DigitalWatch" request directly to your asset folder.
 */
app.use('/DigitalWatch', express.static(path.join(__dirname, '..', 'DigitalWatch'), {
    maxAge: '1d', // Cache frames to keep scroll animations fluid and stutter-free
    immutable: true
}));

/**
 * 2. Serve Frontend Static Resources
 * Step up one directory level ('..') out of Backend, then target 'Frontend'.
 */
app.use(express.static(path.join(__dirname, '..', 'Frontend')));

/**
 * 3. Primary Route
 * Delivers your index.html file seamlessly.
 */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'Frontend', 'index.html'));
});

/**
 * 4. Wildcard Catch-All Error Handler
 * Configured using a native Regular Expression literal pattern to remain
 * fully compatible with strict Express v5/path-to-regexp specifications.
 */
app.get(/.*$/, (req, res) => {
    res.redirect('/');
});

// Fire up the node runner
app.listen(PORT, () => {
    console.log(`\n🚀 DigWatch Backend Server running beautifully!`);
    console.log(`💻 Local Address: http://localhost:${PORT}\n`);
});