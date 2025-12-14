import mongoose from "mongoose";
const {Schema}=mongoose;
const studentSchema = new mongoose.Schema({
  studentId:{type:String,required:true},
  name: { type: String, required: true },
  enrolledCourses:[{type:Schema.Types.ObjectId,ref:"Course"}]
});

export default mongoose.model("Student", studentSchema);
