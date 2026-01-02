import connectDB from '@/db/connect';
import Appointment from '@/db/models/Appointment';

export async function POST(req) {
  try {
    await connectDB();
    const data = await req.json();

    const newAppointment = new Appointment(data);
    const savedAppointment = await newAppointment.save();

    return new Response(JSON.stringify(savedAppointment), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
