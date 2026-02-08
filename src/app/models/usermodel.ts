import mongoose from "mongoose";


interface IUser {
    _id? :string,
    name :string,
    email :string,
    password :string
    mobileno?:string,
    role :string
}


const userSchema = new mongoose.Schema <IUser>({
    name :{type:String,required:true},
    email :{type:String,required:true},
    password :{type:String,required:true},
    mobileno :{type:String},
    role :{type:String,required:true}

});

const User= mongoose.models?.User || mongoose.model("User",userSchema);


export default User;




