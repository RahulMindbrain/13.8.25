// Interface
import mongoose from "mongoose";
export interface school_basic_master {
  tenantId: mongoose.Types.ObjectId;
  school_id: string;
  school_name: string;
  school_code: string;
  school_logo: string; // File URL
  type: "government" | "private" | "international";

  medium_of_instruction: "hindi" | "english" | "odia";

  academic_board: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  district: string;
  state: string;
  country: string;
  pincode: string;
  phone_number: string;
  alternate_phone?: string;
  email: string;
  website?: string;
  createdAt: Date;
  updatedAt: Date;
}
