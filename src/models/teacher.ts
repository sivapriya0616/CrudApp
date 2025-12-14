import mongoose from "mongoose";


const teacherSchema = new mongoose.Schema({
  teacherId:{type:String,required:true},
  name: { type: String, required: true  },
  subject:{type:String, required:true},
  courses:[{type:mongoose.Schema.Types.ObjectId, ref:"Course"}]
});

export default mongoose.model("Teacher", teacherSchema);
