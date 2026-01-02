// pages/api/contact.js
import { MongoClient } from 'mongodb';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Extract data from the request body (form submission)
    const { name, email, message } = req.body;

    try {
      // Connect to MongoDB (replace with your actual MongoDB connection string)
      const client = await MongoClient.connect('your-mongo-db-connection-string');
      const db = client.db();

      // Insert the contact form data into a collection (e.g., 'contacts')
      await db.collection('contacts').insertOne({
        name,
        email,
        message,
        timestamp: new Date(), // Optional, to track when the form was submitted
      });

      // Respond back to the client with a success message
      res.status(200).json({ message: 'Your message has been sent successfully!' });

      client.close();
    } catch (error) {
      // Handle any errors that may occur
      res.status(500).json({ message: 'There was an error, please try again later.' });
    }
  } else {
    // Handle cases where the method is not POST
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
