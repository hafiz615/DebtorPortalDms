import React, { useEffect, useState } from "react";
import { CircularProgress, Grid, useMediaQuery } from "@mui/material";

import AppLogo from "../assets/appLogo.png";
import { Colors } from "../config/default";
import SummarizedRecommendation from "../screens/summarizedRecommendation";
import SelectPlan from "../screens/selectPlan";
import { GetSettlementRanges } from "../services/services";
import { useSelector } from "react-redux";
import { useToast } from "../toaster/toastContext";
import { useParams } from "react-router-dom";

const Summary = () => {
  const [settlementData, setSettlementData] = useState();
  const [loading, setLoading] = useState(false);
  const [selectedPlanInfo, setSelectedPlanInfo] = useState({
    plan: "",
    share: "",
    percentage: "",
  });
  const extraSmallScreen = useMediaQuery("(max-width:600px)");
  const creditorIds = useSelector((state) => state.creditors.creditorIds);
  const { showToast } = useToast();
  const id = useParams();

  const getSettlementRanges = async (debtor) => {
    setLoading(true);
    const payload = { caseIds: creditorIds };
    const res = await GetSettlementRanges(payload, debtor?.id);
    if (res?.status === 200) {
      setLoading(false);
      setSettlementData(res?.data?.data);
    } else {
      setLoading(false);
      const errorMessage = res?.response?.data?.message;
      showToast(errorMessage, "error");
    }
  };

  useEffect(() => {
    getSettlementRanges(id);
  }, []);

  return (
    <Grid
      sx={{
        width: "100%",
        height: "100vh",
        background: Colors.GRADIENT,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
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
      <div
        style={{
          width: extraSmallScreen ? "95%" : "85%",
          height: extraSmallScreen ? "95%" : "85%",
          backgroundColor: Colors.WHITE,
          borderRadius: "10px",
        }}
      >
        {loading ? (
          <div
            style={{
              height: "100%",
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress size={120} sx={{ color: Colors.PURPLE }} />
          </div>
        ) : (
          <>
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                marginTop: "10px",
              }}
            >
              <img src={AppLogo} alt="App Logo" />
            </div>
            {selectedPlanInfo?.plan ? (
              <SelectPlan
                selectedPlanInfo={selectedPlanInfo}
                settlementData={settlementData}
              />
            ) : (
              <SummarizedRecommendation
                setSelectedPlanInfo={setSelectedPlanInfo}
                settlementData={settlementData}
              />
            )}
          </>
        )}
      </div>
    </Grid>
  );
};

export default Summary;
