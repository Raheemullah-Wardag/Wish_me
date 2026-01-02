const express = require("express");
const bodyParser = require("body-parser");
const connectToDatabase = require("./lib/db");

const app = express();
app.use(bodyParser.json());

// Add Appointment
app.post("/api/appointments", async (req, res) => {
  const { name, email, contact, password } = req.body;

  try {
    const db = await connectToDatabase();
    const result = await db.collection("appointments").insertOne({
      name,
      email,
      contact,
      password, // Hash passwords in real apps!
    });
    res.status(201).send({ message: "Appointment added", id: result.insertedId });
  } catch (error) {
    res.status(500).send({ message: "Error adding appointment", error });
  }
});

// Get Appointments
app.get("/api/appointments", async (req, res) => {
  try {
    const db = await connectToDatabase();
    const appointments = await db.collection("appointments").find().toArray();
    res.status(200).send(appointments);
  } catch (error) {
    res.status(500).send({ message: "Error retrieving appointments", error });
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
