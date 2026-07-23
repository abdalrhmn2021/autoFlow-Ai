"use server"

import { auth } from "@/auth";
import connectToDatabase from "@/lib/db";
import Flow from "@/models/Flow";
import { FlowExecutor } from "@/lib/workflow/executer";
import { Types } from "mongoose";
import { Workflow } from "@/lib/workflow/types";


export async function runFlowManually(flowId:string , startNodeId?:string) {

    const session = await auth()

    if(!session?.user || !session.user.id){
        throw new Error ("Unauthorized")
    }

    await connectToDatabase()

    const flowDc = await Flow.findOne({
        _id:new Types.ObjectId(flowId),
        userId:new Types.ObjectId(session.user.id)
    })

    if(!flowDc){
        throw new Error("Flow not found")
    }

    const workflow:Workflow = {
        id:flowDc._id.toString(),
        userId:flowDc.userId.toString(),
        nodes:flowDc.nodes,
        edges:flowDc.edges
    } 
    
    const excutor = new FlowExecutor(workflow , {}, "manual")

    try{
        const result = await excutor.execute(startNodeId);
        return{
            success:true,
            result
        }
    }catch(error : any){
        console.error("Manual flow exection failed",error)
        return {
            success:false,
            error:error.message || "Excution failed"
        }
    }
}