import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: "dwavtlwjj",
  api_key: "857133377531982",
  api_secret: "q_ciu6KVvBiv41tC2jnSm5qcdEE",
});

export default cloudinary;
