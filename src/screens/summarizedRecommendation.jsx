import React, { useEffect, useState } from "react";

import {
  Grid,
  Typography,
  Paper,
  useMediaQuery,
  IconButton,
  Box,
  Button,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";

import CustomTable from "../components/table";
import { FONT_FAMILY } from "../constants/appConstatnts";
import { Colors } from "../config/default";
import { isEqual } from "lodash";
import Graphs from "../components/graphs";
import { PlanCard } from "../components/planCard";
import TextButton from "../components/textButton";
import { CloseOutlined } from "@mui/icons-material";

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

export default function SummarizedRecommendation({ settlementData }) {
  const [rows, setRows] = useState([]);
  const [showProfitGraphs, setShowProfitGraphs] = useState(false);
  const [showSalesGraphs, setShowSalesGraphs] = useState(false);
  const plans = settlementData?.plans;
  const allCreditorsRecord = settlementData?.allCreditorsResult;
  const yearlyProfitMargin = settlementData?.yearlyProfitMargin;
  const yearlySales = settlementData?.yearlySales;
  const extraSmallScreen = useMediaQuery("(max-width:600px)");
  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    const initialOptions = (settlementData?.creditors || [])?.reduce(
      (acc, creditor) => {
        acc[creditor?.name] = "included";
        return acc;
      },
      {}
    );
    setSelectedOptions(initialOptions);
  }, [settlementData]);

  useEffect(() => {
    const generatedData = allCreditorsRecord
      ?.filter((item) => selectedOptions?.[item?.name] === "included")
      .map((item) => ({
        name: item?.name || "-",
        payableAmount: item?.payableAmount ? `$${item?.payableAmount}` : "-",
        balance: item?.balance ? `$${item?.balance}` : "-",
        weeklyPayment: item?.weeklyPayment ? `$${item?.weeklyPayment}` : "-",
        interestRate: item?.interestRate ? `${item?.interestRate}%` : "-",
      }));

    if (!isEqual(generatedData, rows)) {
      setRows(generatedData);
    }
  }, [allCreditorsRecord, selectedOptions, rows, setRows]);

  useEffect(() => {
    if (showProfitGraphs) {
      setShowProfitGraphs(false);
    } else if (showSalesGraphs) {
      setShowSalesGraphs(false);
    }
  }, [extraSmallScreen]);

  const handleToggle = (creditorName, value) => {
    if (value) {
      setSelectedOptions((prev) => ({
        ...prev,
        [creditorName]: value,
      }));
    }
  };

  const calculateTotalWeeklyPayment = (creditors, selectedOptions) => {
    return creditors
      ?.filter((creditor) => selectedOptions[creditor.name] === "included")
      ?.reduce((total, creditor) => total + (creditor.weeklyPayment || 0), 0);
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
      {showProfitGraphs ? (
        <Grid spacing={2}>
          <div
            style={{ display: "flex", justifyContent: "right", width: "100%" }}
          >
            <IconButton onClick={() => setShowProfitGraphs(false)}>
              <CloseOutlined />
            </IconButton>
          </div>
          <Graphs salesData={yearlyProfitMargin} title="Profit Margin" />
        </Grid>
      ) : showSalesGraphs ? (
        <Grid spacing={2}>
          <div
            style={{ display: "flex", justifyContent: "right", width: "100%" }}
          >
            <IconButton onClick={() => setShowSalesGraphs(false)}>
              <CloseOutlined />
            </IconButton>
          </div>
          <Graphs salesData={yearlySales} title="Sales" />
        </Grid>
      ) : (
        <>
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
              <Typography sx={commonTextStyles}>
                What we offer in following plan
              </Typography>
              <Box
                sx={{ mb: "1rem" }}
                display="flex"
                flexDirection="column"
                gap={2}
              >
                {settlementData?.creditors?.map((creditor) => (
                  <Box
                    key={creditor?.name}
                    display="flex"
                    alignItems="center"
                    gap={2}
                  >
                    <Button
                      variant="contained"
                      sx={{
                        borderRadius: "10px",
                        backgroundColor: Colors.PURPLE,
                        fontFamily: FONT_FAMILY,
                        textTransform: "none",
                        width: "10rem",
                      }}
                    >
                      {creditor?.name}
                    </Button>
                    <ToggleButtonGroup
                      value={selectedOptions[creditor?.name]}
                      exclusive
                      onChange={(event, value) =>
                        handleToggle(creditor?.name, value)
                      }
                    >
                      <ToggleButton
                        value="included"
                        selected={
                          selectedOptions[creditor?.name] === "included"
                        }
                        sx={{ textTransform: "none", fontFamily: FONT_FAMILY }}
                      >
                        Included
                      </ToggleButton>
                      <ToggleButton
                        value="excluded"
                        selected={
                          selectedOptions[creditor?.name] === "excluded"
                        }
                        sx={{ textTransform: "none", fontFamily: FONT_FAMILY }}
                      >
                        Excluded
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Box>
                ))}
              </Box>
              <Grid sx={{ width: "100%", height: { xs: "30vh", md: "60vh" } }}>
                <iframe
                  style={{ borderRadius: "10px" }}
                  width="100%"
                  height="100%"
                  src={settlementData?.videoUrl}
                  title="Embedded Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </Grid>

              <Typography sx={commonTextStyles}>
                All Creditor Details
              </Typography>
              <Grid container sx={{ justifyContent: "space-between" }}>
                <Grid xs={12} md={8.5}>
                  <CustomTable tableHeader={tableHeader} rows={rows} />
                </Grid>
                <Grid xs={12} md={3} sx={{ mt: { xs: "1rem", md: "0rem" } }}>
                  <PlanCard
                    planTitle="Payment Plan"
                    label="Weekly Payment"
                    value={`$${calculateTotalWeeklyPayment(
                      allCreditorsRecord,
                      selectedOptions
                    )}`}
                    disabled={!plans?.weeklyPayment}
                    expandKey="plan3"
                  />
                </Grid>
              </Grid>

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
                      {settlementData?.avgMonthlySales
                        ? `$${settlementData?.avgMonthlySales}`
                        : "-"}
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
                      {settlementData?.netProfitMargin
                        ? `${settlementData?.netProfitMargin}%`
                        : "-"}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              {extraSmallScreen ? (
                <>
                  <TextButton
                    buttonText="View Profit Graph"
                    backgroundColor={Colors.PURPLE}
                    hoverColor={Colors.PURPLE}
                    borderRadius="10px"
                    marginTop="1rem"
                    width="100%"
                    height="2.5rem"
                    padding="1.5rem 0rem"
                    onClick={() => setShowProfitGraphs(true)}
                  />
                  <TextButton
                    buttonText="View Sales Graph"
                    backgroundColor={Colors.PURPLE}
                    hoverColor={Colors.PURPLE}
                    borderRadius="10px"
                    marginTop="1rem"
                    width="100%"
                    height="2.5rem"
                    padding="1.5rem 0rem"
                    onClick={() => setShowSalesGraphs(true)}
                  />
                </>
              ) : (
                <>
                  <Typography sx={commonTextStyles}>Yearly Results</Typography>
                  <Grid container spacing={2}>
                    <Graphs salesData={yearlySales} title="Sales" />
                    <Graphs
                      salesData={yearlyProfitMargin}
                      title="Profit Margin"
                    />
                  </Grid>
                </>
              )}
            </Grid>
          </div>
        </>
      )}
    </div>
  );
}
