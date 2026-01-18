import User from "../models/User.js";
import Goal from "../models/Goal.js";


export const getPatients = async (req, res) => {
  try {
   
    const patients = await User.find({ role: "patient" }).select("-password");
    
    res.status(200).json(patients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching patients: " + err.message });
  }
};


export const getPatientCompliance = async (req, res) => {
  try {
    const patientId = req.params.id;

    
    const patient = await User.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    
    const goals = await Goal.find({ userId: patientId }).sort({ date: -1 });
    
    res.status(200).json(goals);
  } catch (err) {
    res.status(500).json({ message: "Error fetching compliance data: " + err.message });
  }
};