import React, { useState } from "react";
import {
  Card,
  CardContent,
  Grid,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  CustomerServiceMessage,
  CustomerServiceMessageShort,
  FONT_FAMILY,
} from "../constants/appConstatnts";
import { Colors } from "../config/default";
import TextButton from "../components/textButton";
import PaymentOptions from "../components/paymentOptions";
import { useNavigate } from "react-router-dom";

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

export default function SelectPlan({ selectedPlanInfo, settlementData }) {
  const [selectedValue, setSelectedValue] = useState("lumpSum");
  const smallScreen = useMediaQuery("(max-width:600px)");
  const navigate = useNavigate();
  const cardsData = [
    { name: "Savings", value: `${selectedPlanInfo?.benefits?.savings}%` },
    { name: "Cash Flow", value: `$${selectedPlanInfo?.benefits?.cashFlow}` },
    {
      name: "Estimated Profits",
      value: `$${selectedPlanInfo?.benefits?.estimatedProfit}`,
    },
    {
      name: "Weeks To Be Free",
      value: `$${selectedPlanInfo?.benefits?.weeksToBeFree}`,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: Colors.WHITE,
        borderBottomRightRadius: "10px",
        borderBottomLeftRadius: "10px",
        paddingBottom: "2rem",
      }}
    >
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
          }}
        >
          <Grid container sx={{ justifyContent: "center" }}>
            <Grid item xs={12} md={3}>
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
                    {selectedPlanInfo?.plan}
                  </Typography>
                  <Typography sx={textStyling}>
                    {selectedPlanInfo?.share}
                  </Typography>
                  <Typography sx={typographyStyling}>
                    {selectedPlanInfo?.percentage}
                  </Typography>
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
                xs={12}
                md={2.75}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  border: `3px solid ${Colors.PURPLE}`,
                  borderRadius: "16px",
                  height: "10rem",
                  mb: { xs: "10px", md: "0" },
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
            {smallScreen ? CustomerServiceMessageShort : CustomerServiceMessage}
          </Typography>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Grid sx={{ width: { xs: "100%", md: "30%" } }}>
              <PaymentOptions
                commissions={settlementData?.commissionPlan}
                selectedValue={selectedValue}
                setSelectedValue={setSelectedValue}
              />
            </Grid>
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
              onClick={() => navigate("/agreement")}
            />
          </div>
        </Grid>
      </div>
    </div>
  );
}
