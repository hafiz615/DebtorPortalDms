import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  IconButton,
} from "@mui/material";

import CustomTable from "../components/table";
import { FONT_FAMILY } from "../constants/appConstatnts";
import { Colors } from "../config/default";
import TextButton from "../components/textButton";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { isEqual } from "lodash";
import Graphs from "../components/graphs";
// import AppointmentScheduler from "../components/appointmentScheduler";

const salesData = [
  { month: "Jan", sales: 100000, profitMargin: 1 },
  { month: "Feb", sales: 150000, profitMargin: 2 },
  { month: "Dec", sales: 500000, profitMargin: 12 },
];

const commonTextStyles = {
  textAlign: "left",
  fontFamily: FONT_FAMILY,
  m: "1.5rem 0px",
  fontWeight: "700",
};

const tableHeader = [
  "Creditor",
  "Payable Amount",
  "Balance",
  "Weekly Payment",
  "Interest Rate",
];

const typographyStyling = {
  fontFamily: "Nunito",
  color: Colors.PURPLE,
  fontSize: "1.5rem",
  fontWeight: "700",
  marginTop: "1rem",
};

const textStyling = {
  fontFamily: "Nunito",
  fontSize: "1rem",
  marginTop: "1rem",
};

const rowArray = [
  {
    payableAmount: "50,000",
    balance: "20,000",
    weeklyPayment: "1200",
    interestRate: "30",
  },
];

const Summary = ({ setCreateCaseSteps }) => {
  const [rows, setRows] = useState([]);
  const [expand, setExpand] = useState({
    plan1: false,
    plan2: false,
    plan3: false,
  });

  useEffect(() => {
    const generatedData = rowArray?.map((item, index) => ({
      creditors: `Creditor ${index + 1}`,
      payableAmount: item?.payableAmount,
      balance: item?.balance,
      weeklyPayment: item?.weeklyPayment,
      interestRate: item?.interestRate,
    }));
    if (!isEqual(generatedData, rowArray)) {
      setRows(generatedData);
    }
  }, []);

  const selectPlan = () => {
    setCreateCaseSteps(3);
  };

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
        Summarized Recommendation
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
          {/* <AppointmentScheduler /> */}

          <Typography sx={commonTextStyles}>
            What we offer in following plan
          </Typography>
          <Grid sx={{ width: "100%", height: { xs: "30vh", md: "60vh" } }}>
            <iframe
              style={{ borderRadius: "10px" }}
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/tgbNymZ7vqY"
              title="Embedded Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </Grid>

          {/* Plan Section */}
          <Typography sx={commonTextStyles}>Select Plan</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: "10px" }}>
                <CardContent sx={{ padding: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      backgroundColor: Colors.LIGHT_GRAY,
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
                    buttonText="CHOOSE PLAN"
                    backgroundColor={Colors.PURPLE}
                    hoverColor={Colors.PURPLE}
                    borderRadius="10px"
                    marginTop="1rem"
                    width="95%"
                    height="2.5rem"
                    padding="1.5rem 0rem"
                    onClick={selectPlan}
                  />
                  <IconButton
                    onClick={() =>
                      setExpand((prevState) => ({
                        ...prevState,
                        plan1: !prevState?.plan1,
                      }))
                    }
                    sx={{ mt: "10px" }}
                  >
                    {expand?.plan1 ? (
                      <ExpandLess sx={{ color: Colors.PURPLE }} />
                    ) : (
                      <ExpandMore sx={{ color: Colors.PURPLE }} />
                    )}
                  </IconButton>
                  {expand?.plan1 && (
                    <Typography sx={textStyling}>Benefits</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card
                style={{
                  border: `2px solid ${Colors.PURPLE}`,
                  borderRadius: "10px",
                }}
              >
                <CardContent sx={{ padding: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      backgroundColor: Colors.LIGHT_GRAY,
                      padding: "16px",
                      fontWeight: "700",
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    Plan 2
                  </Typography>
                  <Typography sx={textStyling}>Maximum</Typography>
                  <Typography sx={typographyStyling}>$30,000</Typography>
                  <TextButton
                    buttonText="CHOOSE PLAN"
                    backgroundColor={Colors.PURPLE}
                    hoverColor={Colors.PURPLE}
                    borderRadius="10px"
                    marginTop="1rem"
                    width="95%"
                    height="2.5rem"
                    padding="1.5rem 0rem"
                    onClick={selectPlan}
                  />
                  <IconButton
                    onClick={() =>
                      setExpand((prevState) => ({
                        ...prevState,
                        plan2: !prevState?.plan2,
                      }))
                    }
                    sx={{ mt: "10px" }}
                  >
                    {expand?.plan2 ? (
                      <ExpandLess sx={{ color: Colors.PURPLE }} />
                    ) : (
                      <ExpandMore sx={{ color: Colors.PURPLE }} />
                    )}
                  </IconButton>
                  {expand?.plan2 && (
                    <Typography sx={textStyling}>Benefits</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: "10px" }}>
                <CardContent sx={{ padding: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      backgroundColor: Colors.LIGHT_GRAY,
                      padding: "16px",
                      fontWeight: "700",
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    Plan 3
                  </Typography>
                  <Typography sx={textStyling}>Weekly Payment</Typography>
                  <Typography sx={typographyStyling}>$1,000</Typography>
                  <TextButton
                    buttonText="CHOOSE PLAN"
                    backgroundColor={Colors.PURPLE}
                    hoverColor={Colors.PURPLE}
                    borderRadius="10px"
                    marginTop="1rem"
                    width="95%"
                    height="2.5rem"
                    padding="1.5rem 0rem"
                    onClick={selectPlan}
                  />
                  <IconButton
                    onClick={() =>
                      setExpand((prevState) => ({
                        ...prevState,
                        plan3: !prevState?.plan3,
                      }))
                    }
                    sx={{ mt: "10px" }}
                  >
                    {expand?.plan3 ? (
                      <ExpandLess sx={{ color: Colors.PURPLE }} />
                    ) : (
                      <ExpandMore sx={{ color: Colors.PURPLE }} />
                    )}
                  </IconButton>
                  {expand?.plan3 && (
                    <Typography sx={textStyling}>Benefits</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Creditor Table */}
          <Typography sx={commonTextStyles}>All Creditors Result</Typography>
          <CustomTable tableHeader={tableHeader} rows={rows} />

          {/* Business Details */}
          <Typography sx={commonTextStyles}>Business Details</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Paper
                style={{
                  padding: "2rem 1rem",
                  borderRadius: "16px",
                  boxShadow: "none",
                  border: `2px solid ${Colors.PURPLE}`,
                }}
              >
                <Typography sx={{ fontFamily: FONT_FAMILY }}>
                  Avg Monthly Sales
                </Typography>
                <Typography
                  sx={{
                    fontFamily: FONT_FAMILY,
                    color: Colors.PURPLE,
                    fontSize: "1.5rem",
                    fontWeight: "700",
                    mt: "8px",
                  }}
                >
                  $35,000.00
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper
                style={{
                  padding: "2rem 1rem",
                  borderRadius: "16px",
                  boxShadow: "none",
                  border: `2px solid ${Colors.PURPLE}`,
                }}
              >
                <Typography sx={{ fontFamily: FONT_FAMILY }}>
                  Net Profit Margin
                </Typography>
                <Typography
                  sx={{
                    fontFamily: FONT_FAMILY,
                    color: Colors.PURPLE,
                    fontSize: "1.5rem",
                    fontWeight: "700",
                    mt: "8px",
                  }}
                >
                  45%
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Yearly Results (Graphs) */}
          <Typography sx={commonTextStyles}>Yearly Results</Typography>
          <Grid container spacing={2}>
            <Graphs salesData={salesData} title="Sales" />
            <Graphs salesData={salesData} title="Profit Margin" />
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default Summary;
