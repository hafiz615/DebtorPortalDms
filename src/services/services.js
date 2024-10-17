import axios from "axios";
import { baseUrl } from "../constants/appConstatnts";
import { setHeaders } from "../config/common";

const BASE_URL = baseUrl();

export const SignIn = async (payload) => {
  try {
    return await axios.post(BASE_URL + "/v1/user/thirdPartySignIn", payload);
  } catch (error) {
    return error;
  }
};

// export const CreateUser = async (payload) => {
//     try {
//       return await axios.post(
//         BASE_URL + "/v1/user/createUser",
//         payload,
//         setHeaders()
//       );
//     } catch (error) {
//       return error;
//     }
//   };

export const GetDebtorSummery = async (id) => {
  try {
    return await axios.get(
      BASE_URL + `/v1/debtor/getDebtorSummery/${id}`,
      setHeaders()
    );
  } catch (error) {
    return error;
  }
};
