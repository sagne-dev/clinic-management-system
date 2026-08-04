
import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String },
  bloodType: { type: String },
  medicalNotes: { type: String },
}, { timestamps: true });

const Patient = mongoose.model('Patient', patientSchema);

export default Patient;