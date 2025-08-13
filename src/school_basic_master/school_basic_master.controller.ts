import TenantModel from '../tenant/tenant.model';
import School_basic_masterModel from './school_basic_master.model'
import { Request, Response } from 'express'

export const details = async (req: Request, res: Response):Promise<any>=>{

	try{
		
	const body = req.body;

	const tenantToken = req.cookies.TenantToken;
	console.log(tenantToken);

	  if (!tenantToken) {
      return res.status(400).json({ message: "Missing tenant token in cookie" });
    }

	  const tenant = await TenantModel.findOne({ tenantToken });

    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found for provided token" });
    }

	const details =new  School_basic_masterModel ({
		tenantId: tenant._id,
		...body
	});

	const newDetail = await details.save();

	res.status(200).json({message:"School Details saved"});

	}catch(e:any){
		res.status(400).json({message:"school details cannot be filled ",error:e.message})
	}

	
}