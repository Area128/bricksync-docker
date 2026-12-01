const { exec } = require("child_process");
var express = require('express');
var router = express.Router();

router.post('/', function (req, res) {
  if (req.body.val === 'on' || req.body.val === 'off') {
    exec("screen -S bricksync -p 0 -X stuff 'blmaster "+req.body.val+"^M'", (error, stdout, stderr) => {
        let responseText = '';
        if (error) {
            responseText = `error: ${error.message} `
            console.log(responseText);
        }
        if (stderr) {
            responseText += `stderr: ${stderr} `
            console.log(`stderr: ${stderr}`);
        }
        res.send(responseText);
    });
  }
})

module.exports = router;
