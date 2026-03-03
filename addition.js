const express = require('express');
const app = express();
app.use(express.json());
app.post("/sum", (req, res) => {
    const a = Number(req.body.a);
    const b = Number(req.body.b);
    res.json({result:a+b});
});
app.listen(3000);