const express = require("express");
const router = express.Router();
const db = require("../db/database");
const axios = require("axios");

// CREATE JOB
router.post("/jobs", (req, res) => {
  const { taskName, payload, priority } = req.body;

  if (!taskName || !priority) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const now = new Date().toISOString();

  db.run(
    `
    INSERT INTO jobs (taskName, payload, priority, status, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      taskName,
      JSON.stringify(payload),
      priority,
      "pending",
      now,
      now
    ],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({ message: "Job created", jobId: this.lastID });
    }
  );
});

// ✅ PASTE GET JOBS CODE HERE
router.get("/jobs", (req, res) => {
  db.all("SELECT * FROM jobs ORDER BY createdAt DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(rows);
  });
});


// RUN JOB
router.post("/run-job/:id", (req, res) => {
  const jobId = req.params.id;

  // Set status = running
  db.run(
    "UPDATE jobs SET status = ?, updatedAt = ? WHERE id = ?",
    ["running", new Date().toISOString(), jobId]
  );

  // Simulate background processing (3 seconds)
  setTimeout(() => {
    // Set status = completed
    db.run(
      "UPDATE jobs SET status = ?, updatedAt = ? WHERE id = ?",
      ["completed", new Date().toISOString(), jobId]
    );

    // Trigger webhook
    const webhookUrl = "https://webhook.site/76f96878-dd3e-47eb-b9bc-dd5a42fe94d4";

    axios
      .post(webhookUrl, {
        jobId: jobId,
        status: "completed",
        completedAt: new Date().toISOString()
      })
      .then(() => {
        console.log("Webhook sent successfully");
      })
      .catch((err) => {
        console.error("Webhook error", err.message);
      });
  }, 3000);

  res.json({ message: "Job started" });
});

module.exports = router;