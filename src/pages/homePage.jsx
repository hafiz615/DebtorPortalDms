import React, { useEffect, useState } from "react";
import SideDrawer from "../components/drawer";
import PaymentCard from "../components/paymentCards";
import CreditorCard from "../components/creditorCards";
import TextButton from "../components/textButton";
import { Colors } from "../config/default";
import { CircularProgress, Grid, Typography } from "@mui/material";
import { FONT_FAMILY } from "../constants/appConstatnts";
import { useNavigate } from "react-router-dom";
import Carousel from "../components/carousel";
import { GetDebtorSummery } from "../services/services";

const commonTextStyles = {
  textAlign: "left",
  fontFamily: FONT_FAMILY,
  width: "100%",
  fontWeight: "600",
  m: "1rem 0rem",
};

function HomePage() {
  const [homeData, setHomeData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getHomeData = async () => {
    setLoading(true);
    const response = await GetDebtorSummery();
    if (response?.status === 200) {
      setLoading(false);
      setHomeData(response?.data?.data);
    }
  };

  useEffect(() => {
    getHomeData();
  }, []);

  return (
    <SideDrawer>
      {loading ? (
        <Grid
          container
          xs={12}
          sx={{
            height: "calc( 100vh - 4.2rem )",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress size={100} sx={{ color: Colors.PURPLE }} />
        </Grid>
      ) : (
        <div className="dashboard">
          <Typography sx={commonTextStyles}>Home</Typography>

          <Grid
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            <section className="summary">
              <SummaryItem
                title="Total Creditors"
                value={homeData?.totalCreditor || "-"}
                color={Colors.SKY_BLUE}
              />
              <SummaryItem
                title="Total Debt"
                value={homeData?.totalDebt ? `$${homeData?.totalDebt}` : "-"}
                color={Colors.PURPLE}
              />
              <SummaryItem
                title="Weekly Payments Remaining"
                value={homeData?.weeklyRemainingPayments || "-"}
                color={Colors.RED}
              />
              <SummaryItem
                title="Saved Till Date"
                value={homeData?.savedTillDate || "-"}
                color={Colors.DARK_GRAY}
              />
            </section>
            <TextButton
              buttonText="Add New Creditor"
              backgroundColor={Colors.PURPLE}
              hoverColor={Colors.PURPLE}
              onClick={() => navigate("/createCase")}
              height="2.5rem"
            />
          </Grid>

          <Typography sx={commonTextStyles}>Upcoming Payments</Typography>
          <section className="upcoming-payments">
            <Carousel
              items={homeData?.upComingPayments}
              renderItem={(item, index) => (
                <PaymentCard
                  companyName={homeData?.companyName}
                  paymentData={homeData?.upComingPayments}
                  index={index}
                />
              )}
              visibleSlides={4}
            />
          </section>

          <Typography sx={commonTextStyles}>Creditor List</Typography>
          <section className="creditor-list">
            <Carousel
              items={homeData?.creditorList}
              renderItem={(item, index) => (
                <CreditorCard
                  creditorData={homeData?.creditorList}
                  index={index}
                />
              )}
              visibleSlides={4}
            />
          </section>
        </div>
      )}
    </SideDrawer>
  );
}
const SummaryItem = ({ title, value, color }) => (
  <Grid
    sx={{
      minWidth: { xs: "50%", md: "auto" },
      maxWidth: { xs: "50%", md: "auto" },
      textAlign: { xs: "center", md: "unset" },
    }}
  >
    <div className="summary-item">{title}</div>
    <div
      className="summary-item"
      style={{ color, fontSize: "1.5rem", textAlign: "center" }}
    >
      {value}
    </div>
  </Grid>
);

export default HomePage;
