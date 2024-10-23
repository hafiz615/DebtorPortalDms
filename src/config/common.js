export const isEmailValid = (email) => {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return emailRegex.test(email);
};

export const setHeaders = () => {
  const headerConfig = {
    headers: { Authorization: "Bearer " + localStorage.getItem("token") },
  };
  return headerConfig;
};

export const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  const options = { month: "short", day: "2-digit", year: "numeric" };
  return date.toLocaleDateString("en-US", options);
};

export const transformResponse = (fileArray) => {
  return fileArray.map((file) => {
    const key = file.path;
    const originalFileName = key.split("-")[0] + ".pdf";

    return {
      key,
      originalFileName,
    };
  });
};
