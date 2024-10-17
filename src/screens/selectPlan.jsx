import React, { useState } from "react";
import { Card, CardContent, Grid, Typography } from "@mui/material";
import {
  CustomerServiceMessage,
  FONT_FAMILY,
} from "../constants/appConstatnts";
import { Colors } from "../config/default";
import TextButton from "../components/textButton";
import PaymentOptions from "../components/paymentOptions";

const typographyStyling = {
  fontFamily: "Nunito",
  color: Colors.WHITE,
  fontSize: "1.5rem",
  fontWeight: "700",
  marginTop: "1rem",
};

const textStyling = {
  fontFamily: "Nunito",
  color: Colors.WHITE,
  fontSize: "1rem",
  marginTop: "1rem",
};

const commonTextStyles = {
  textAlign: "left",
  fontFamily: FONT_FAMILY,
  m: "1.5rem 0px",
  fontWeight: "700",
};

const cardsData = [
  { name: "Savings", value: "35%" },
  { name: "Cash Flow", value: "$35,000" },
  { name: "Estimated Profits", value: "$9,000,000" },
  { name: "Weeks To Be Free", value: "12" },
];

export default function SelectPlan({ setCreateCaseSteps }) {
  const [selectedValue, setSelectedValue] = useState("lumpSum");

  return (
    <div>
      <Typography
        sx={{ textAlign: "center", fontFamily: FONT_FAMILY, mt: "10px" }}
      >
        Congratulations you selected the plan
      </Typography>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Grid
          sx={{
            padding: "1rem 2rem",
            textAlign: "center",
            border: `1px solid ${Colors.LIGHT_GRAY}`,
            borderRadius: "5px",
            width: "85%",
            marginTop: "1rem",
            height: "55vh",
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
          <Grid container sx={{ justifyContent: "center" }}>
            <Grid item xs={3}>
              <Card
                sx={{ borderRadius: "10px", backgroundColor: Colors.PURPLE }}
              >
                <CardContent sx={{ padding: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      backgroundColor: Colors.DARK_PURPLE,
                      color: Colors.WHITE,
                      padding: "16px",
                      fontWeight: "700",
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    Plan 1
                  </Typography>
                  <Typography sx={textStyling}>Percentage Share</Typography>
                  <Typography sx={typographyStyling}>20%</Typography>
                  <TextButton
                    buttonText="PLAN SELECTED"
                    backgroundColor={Colors.WHITE}
                    hoverColor={Colors.WHITE}
                    borderRadius="10px"
                    marginTop="1rem"
                    width="90%"
                    height="2.5rem"
                    padding="1.5rem 0rem"
                    fontColor={Colors.PURPLE}
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          <Typography sx={commonTextStyles}>Selected Plan Benefits</Typography>
          <Grid container sx={{ justifyContent: "space-between" }}>
            {cardsData?.map((item) => (
              <Grid
                container
                item
                xs={2.75}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  border: `3px solid ${Colors.PURPLE}`,
                  borderRadius: "16px",
                  height: "10rem",
                }}
              >
                <Typography
                  sx={{
                    textAlign: "center",
                    fontFamily: FONT_FAMILY,
                    fontSize: "1.25rem",
                  }}
                >
                  {item?.name}
                </Typography>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontFamily: FONT_FAMILY,
                    mt: "10px",
                    color: Colors.PURPLE,
                    fontWeight: "700",
                    fontSize: "1.25rem",
                  }}
                >
                  {item?.value}
                </Typography>
              </Grid>
            ))}
          </Grid>
          <Typography sx={commonTextStyles}>
            {CustomerServiceMessage}
          </Typography>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "30%" }}>
              <PaymentOptions
                selectedValue={selectedValue}
                setSelectedValue={setSelectedValue}
              />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <TextButton
              buttonText="LET'S GO"
              backgroundColor={Colors.PURPLE}
              hoverColor={Colors.PURPLE}
              borderRadius="6px"
              marginTop="1rem"
              width="20rem"
              height="2.5rem"
              padding="1.5rem 0rem"
              fontColor={Colors.WHITE}
              onClick={() => setCreateCaseSteps(4)}
            />
          </div>
        </Grid>
      </div>
    </div>
  );
}
