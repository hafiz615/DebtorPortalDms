import React from "react";
import CustomTextField from "../components/customField";
import { Colors } from "../config/default";
import { Grid, Typography } from "@mui/material";
import { FONT_FAMILY } from "../constants/appConstatnts";

const CreditorsDetail = ({ creditors, setCreditors }) => {
  const handleInputChange = (index, field, value) => {
    const updatedCreditors = creditors?.map((creditor, i) =>
      i === index ? { ...creditor, [field]: value } : creditor
    );
    setCreditors(updatedCreditors);
  };

  return (
    <Grid
      sx={{
        padding: "1rem 2rem",
        textAlign: "center",
        border: `1px solid ${Colors.LIGHT_GRAY}`,
        borderRadius: "5px",
        width: "85%",
        marginTop: "1rem",
        height: "45vh",
        overflowY: "auto",
        "&::-webkit-scrollbar": {
          width: "5px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#E5E5E5",
          borderRadius: "8px",
        },
        "&::-webkit-scrollbar-track": {
          marginTop: ".8rem",
          marginBottom: ".8rem",
          backgroundColor: Colors.WHITE,
          borderRadius: "8px",
        },
      }}
    >
      <div>
        <Typography
          sx={{
            textAlign: "start",
            fontFamily: FONT_FAMILY,
            m: "10px 0px",
            fontWeight: "700",
          }}
        >
          MCAs and Details
        </Typography>
      </div>

      {creditors?.map((creditor, index) => (
        <div
          key={creditor.id}
          style={{
            border: `1px solid ${Colors.LIGHT_GRAY}`,
            padding: "16px",
            marginBottom: "16px",
            borderRadius: "8px",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <Typography
              sx={{ fontFamily: FONT_FAMILY, fontWeight: "700", mb: "10px" }}
            >
              {creditor?.creditorName}
            </Typography>
          </div>
          <Grid
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: "0px", md: "10px" },
            }}
          >
            <CustomTextField
              readOnly={true}
              label="Payback Amount"
              value={
                creditor?.paybackAmount > 0
                  ? `$${creditor?.paybackAmount}`
                  : "-"
              }
              onChange={(e) =>
                handleInputChange(index, "paybackAmount", e.target.value)
              }
            />
            <CustomTextField
              readOnly={true}
              label="Balance"
              value={creditor?.balance > 0 ? `$${creditor?.balance}` : "-"}
              onChange={(e) =>
                handleInputChange(index, "balance", e.target.value)
              }
            />
            <CustomTextField
              readOnly={true}
              label="Current Payment"
              value={creditor?.currentPayment ? creditor?.currentPayment : "-"}
              onChange={(e) =>
                handleInputChange(index, "currentPayment", e.target.value)
              }
            />
            <CustomTextField
              readOnly={true}
              label="APR"
              value={creditor?.apr ? creditor?.apr : "-"}
              onChange={(e) => handleInputChange(index, "apr", e.target.value)}
            />
          </Grid>
        </div>
      ))}
    </Grid>
  );
};

export default CreditorsDetail;
