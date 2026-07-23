import connection from "./redis"
import {Queue} from "bullmq";

export const flowQueue = new Queue("flow-execution",{
    connection,
    defaultJobOptions:{
        attempts:3,
        backoff:{
            type:"exponential",
            delay:1000,
        }
    }
}) 