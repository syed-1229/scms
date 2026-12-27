import { config } from "dotenv";

config();

/*
|--------------------------------------------------------------------------
| College / Institution Details
|--------------------------------------------------------------------------
| Shown on the public website, in the help chatbot and on generated
| reports. Set these in backend/.env — empty values are simply hidden.
*/

const collegeConfig = {
  name: process.env.COLLEGE_NAME || "Smart College Management System",
  shortName: process.env.COLLEGE_SHORT_NAME || "SCMS",
  tagline: process.env.COLLEGE_TAGLINE || "",
  about: process.env.COLLEGE_ABOUT || "",
  email: process.env.COLLEGE_EMAIL || "",
  phone: process.env.COLLEGE_PHONE || "",
  address: process.env.COLLEGE_ADDRESS || "",
  officeHours: process.env.COLLEGE_OFFICE_HOURS || "",
};

/*
|--------------------------------------------------------------------------
| UPI Payee Details
|--------------------------------------------------------------------------
| UPI payments are only offered when UPI_VPA is set. No payment gateway is
| integrated: students pay through their UPI app and the admin office
| verifies the UTR before the payment counts towards the fee.
*/

const upiConfig = {
  vpa: process.env.UPI_VPA || "",
  payeeName: process.env.UPI_PAYEE_NAME || collegeConfig.name,
};

export { collegeConfig, upiConfig };

export default collegeConfig;
