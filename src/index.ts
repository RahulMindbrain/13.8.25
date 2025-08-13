import dotenv from 'dotenv';
import express, {Request, Response} from 'express'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser';
const app = express()

dotenv.config();
app.use(express.json());
app.use(cookieParser());

const MONGO_URL=process.env.MONGO_URL as string;
const PORT=process.env.PORT;


mongoose.connect(MONGO_URL).then(()=>{console.log("Database connected")}).catch((e:any)=>{console.log("Database Error Occured")})



//dont delete below line
// Routes
import School_basic_masterRouter from './school_basic_master/school_basic_master.routes'
import TenantRouter from './tenant/tenant.routes'
app.get('/', (req: Request, res: Response) => {
    res.send('Your server is running!')
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})
app.use('/tenant', TenantRouter)
app.use('/school_basic_master', School_basic_masterRouter)