const express = require('express');
const app = express();
const port = 5001; 

app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.post('/weft-calc', (req, res) => {

    console.log("Weft calculator received:", req.body)

    try {        
        let weftInfo = req.body
        let pickLength = weftInfo.pickLength
        let picksPerInch = weftInfo.picksPerInch
        let projectLength = weftInfo.projectLength
        
        let weftYardage = Math.ceil((pickLength * picksPerInch * projectLength) / 36)

        res.status(200).json({
            weftYardage: weftYardage
        })

    } catch (err) {
        res.status(500).json({
            error: "Internal server error",
            message: err.message
        });
    }
    
});

// Let developer know that server is online & which port to use.
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});