const express = require("express");
const app = express();

const PORT = 3000;

const {queryLogsAdvanced , parseLogs} = require("./logs");
const  {logs} = require("./data");

const parsedLogs = parseLogs(logs);


app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/logs", (req, res) => {
  const options = {
    ...req.query
  };
  const result = queryLogsAdvanced(parsedLogs, options);
  res.json(result);
});


//http://localhost:3000