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

export const UploadMcaAndStatements = async (payload) => {
  try {
    return await axios.post(
      BASE_URL + "/v1/debtor/getMcaAndFinancials",
      payload,
      setHeaders()
    );
  } catch (error) {
    return error;
  }
};

export const GetDebtorSummery = async () => {
  try {
    return await axios.get(
      BASE_URL + `/v1/debtor/getDebtorSummery`,
      setHeaders()
    );
  } catch (error) {
    return error;
  }
};

export const UploadFiles = async (data) => {
  const formData = new FormData();
  for (let i = 0; i < data.length; i++) {
    formData.append("files", data[i].file || data[i]);
  }
  try {
    return await axios.post(
      BASE_URL + "/v1/upload/files",
      formData,
      setHeaders()
    );
  } catch (error) {
    return error;
  }
};

export const GetSettlementRanges = async (payload, id) => {
  try {
    return await axios.post(
      BASE_URL + `/v1/debtor/analyzeAndGetSettlementRanges/${id}`,
      payload,
      setHeaders()
    );
  } catch (error) {
    return error;
  }
};
