import { model, Schema, Document } from "mongoose";
import { school_basic_master } from "./school_basic_master.interface";
import crypto from "crypto";

export interface SchoolBasicMasterDoc extends school_basic_master, Document {}

const SchoolBasicMasterSchema = new Schema<SchoolBasicMasterDoc>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Tenant",
    },
    school_id: {
      type: String,
      unique: true,
      
      trim: true,
      default: () => `school_${crypto.randomBytes(4).toString("hex")}`, // 8-char random suffix
    },
    school_name: {
      type: String,
      required: true,
      trim: true,
      lowercase:true,
      maxlength: 100,
    },
    school_code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 16,
      uppercase: true,
    },
   school_logo: {
    type: String,
    validate: {
      validator: (val: string) => /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i.test(val),
      message: "Invalid logo URL"
    }
  },
    type: {
      type: String,
      required: true,
      enum: ["government", "private", "international"],
      lowercase: true,
      trim: true,
    },
    medium_of_instruction: {
      type: String,
      required: true,
      enum: ["hindi", "english", "odia"],
      lowercase: true,
      trim: true,
    },
    academic_board: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    address_line1: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    address_line2: {
      type: String,
      trim: true,
      maxlength: 100,
      required: false,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    district: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    state: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    country: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
      default: "India",
    },
    pincode: {
      type: String,
      required: true,
      trim: true,
      maxlength: 10,
    },
    phone_number: {
      type: String,
      required: true,
      trim: true,
      maxlength: 15,
    },
    alternate_phone: {
      type: String,
      trim: true,
      maxlength: 15,
      required: false,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      lowercase: true,
      validate: {
        validator: function (v: string) {
          // simple email regex
          return /^\S+@\S+\.\S+$/.test(v);
        },
        message: (props: any) => `${props.value} is not a valid email!`,
      },
    },
    website: {
      type: String,
      trim: true,
      maxlength: 100,
      required: false,
    },
  },
  { timestamps: true }
);

const School_basic_masterModel = model<SchoolBasicMasterDoc>(
  "School_basic_master",
  SchoolBasicMasterSchema
);
export default School_basic_masterModel;
