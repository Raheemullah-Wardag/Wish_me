// pages/api/appointment.js
import { MongoClient } from 'mongodb';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Extract data from the request body (the form submission data)
    const { name, phone, email, appointmentDate } = req.body;

    try {
      // Connect to MongoDB (or any other database you're using)
      const client = await MongoClient.connect('your-mongo-db-connection-string');
      const db = client.db();

      // Insert the form data into the appointments collection
      await db.collection('appointments').insertOne({
        name,
        phone,
        email,
        appointmentDate,
      });

      // Respond back to the client (browser) with success message
      res.status(200).json({ message: 'Appointment booked successfully!' });

      client.close();
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
