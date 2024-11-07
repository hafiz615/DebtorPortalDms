import React, { useEffect, useState } from "react";

import {
  Grid,
  Typography,
  Paper,
  useMediaQuery,
  IconButton,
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

export default function SummarizedRecommendation({
  setSelectedPlanInfo,
  settlementData,
}) {
  const [rows, setRows] = useState([]);
  const [showProfitGraphs, setShowProfitGraphs] = useState(false);
  const [showSalesGraphs, setShowSalesGraphs] = useState(false);
  const extraSmallScreen = useMediaQuery("(max-width:600px)");

  const plans = settlementData?.plans;
  const allCreditorsRecord = settlementData?.allCreditorsResult;
  const yearlyProfitMargin = settlementData?.yearlyProfitMargin;
  const yearlySales = settlementData?.yearlySales;

  useEffect(() => {
    const generatedData = allCreditorsRecord?.map((item) => ({
      name: item?.name || "-",
      payableAmount: `$${item?.payableAmount}` || "-",
      balance: `$${item?.balance}` || "-",
      weeklyPayment: `$${item?.weeklyPayment}` || "-",
      interestRate: `${item?.interestRate}%` || "-",
    }));
    if (!isEqual(generatedData)) {
      setRows(generatedData);
    }
  }, [allCreditorsRecord]);

  useEffect(() => {
    if (showProfitGraphs) {
      setShowProfitGraphs(false);
    } else if (showSalesGraphs) {
      setShowSalesGraphs(false);
    }
  }, [extraSmallScreen]);

  const selectPlan = (plan, share, percentage, benefits) => {
    setSelectedPlanInfo({
      plan: plan,
      share: share,
      percentage: percentage,
      benefits: benefits,
    });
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
              <Grid sx={{ width: "100%", height: { xs: "30vh", md: "60vh" } }}>
                <iframe
                  style={{ borderRadius: "10px" }}
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/RGOj5yH7evk"
                  title="Embedded Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </Grid>

              <Typography sx={commonTextStyles}>Select Plan</Typography>
              <Grid container spacing={2}>
                <PlanCard
                  planTitle="Plan 1"
                  label="Percentage Share"
                  benefits={settlementData?.benefits?.percentageShare}
                  value={
                    plans?.percentageShare ? `${plans?.percentageShare}%` : "-"
                  }
                  disabled={!plans?.percentageShare}
                  expandKey="plan1"
                  onSelect={() =>
                    selectPlan(
                      "Plan 1",
                      "Percentage Share",
                      `${plans?.percentageShare}%`,
                      settlementData?.benefits?.percentageShare
                    )
                  }
                />
                <PlanCard
                  planTitle="Plan 2"
                  label="Maximum"
                  benefits={settlementData?.benefits?.maximum}
                  value={plans?.maximum ? `$${plans?.maximum}` : "-"}
                  disabled={!plans?.maximum}
                  expandKey="plan2"
                  onSelect={() =>
                    selectPlan(
                      "Plan 2",
                      "Maximum",
                      `$${plans?.maximum}`,
                      settlementData?.benefits?.maximum
                    )
                  }
                />
                <PlanCard
                  planTitle="Plan 3"
                  label="Weekly Payment"
                  benefits={settlementData?.benefits?.weeklyPayment}
                  value={
                    plans?.weeklyPayment ? `$${plans?.weeklyPayment}` : "-"
                  }
                  disabled={!plans?.weeklyPayment}
                  expandKey="plan3"
                  onSelect={() =>
                    selectPlan(
                      "Plan 3",
                      "Weekly Payment",
                      `$${plans?.weeklyPayment}`,
                      settlementData?.benefits?.weeklyPayment
                    )
                  }
                />
              </Grid>

              <Typography sx={commonTextStyles}>
                All Creditors Result
              </Typography>
              <CustomTable tableHeader={tableHeader} rows={rows} />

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
