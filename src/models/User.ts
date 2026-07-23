import { Select } from "@/components/ui/select";
import mongoose , {Schema , model , models} from "mongoose";
import { unique } from "next/dist/build/utils";
import { email, string } from "zod";

const UserScema=new Schema({
    name:{
        type:String,
        require:[true,"Name is require"]
    },
    email:{
        type:String,
        unique:true,
        require:[true,"Email is require"]
    },
    password:{
        type:String,
        select:false
    },
    images:{
        type:String,
    },
    credits:{
        type:Number,
        default:100,
    },
    creditsUsed:{
        type:Number,
        default:0
    },
    plan:{
        type:String,
        enum:["free","pro","enterprise"],
        default:"free"
    }
},{timestamps:true})

const User = models.User || model("User",UserScema)

export default User;