import express from 'express'
const School_basic_masterRouter = express.Router()
import { details } from './school_basic_master.controller'

School_basic_masterRouter.post('/details', details)

export default School_basic_masterRouter;