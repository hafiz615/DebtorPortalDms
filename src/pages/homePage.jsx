import React, { useEffect, useState } from "react";
import SideDrawer from "../components/drawer";
import PaymentCard from "../components/paymentCards";
import CreditorCard from "../components/creditorCards";
import TextButton from "../components/textButton";
import { Colors } from "../config/default";
import { Grid, Typography } from "@mui/material";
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
  const [homeData, setHomeData] = useState({
    creditorList: [
      {
        _id: "66ae548d14a585538d692216",
        totalDebt: 9900,
        remaining: 9900,
        creditorEmail: "accountsupport@bittyadvance.com",
        creditorName: "Bitty Advance 2, LLC",
        status: "On Hold",
      },
      {
        _id: "66c45efc1e1baa021f7757b6",
        totalDebt: 10000,
        remaining: 10000,
        creditorEmail: "lailaskhan@gmail.com",
        creditorName: "Laila Khan",
        status: "On Hold",
      },
      {
        _id: "66c45efc1e1baa021f7757b6",
        totalDebt: 10000,
        remaining: 10000,
        creditorEmail: "lailaskhan@gmail.com",
        creditorName: "Laila Khan",
        status: "On Hold",
      },
      {
        _id: "66c45efc1e1baa021f7757b6",
        totalDebt: 10000,
        remaining: 10000,
        creditorEmail: "lailaskhan@gmail.com",
        creditorName: "Laila Khan",
        status: "On Hold",
      },
      {
        _id: "66c45efc1e1baa021f7757b6",
        totalDebt: 10000,
        remaining: 10000,
        creditorEmail: "lailaskhan@gmail.com",
        creditorName: "Laila Khan",
        status: "On Hold",
      },
    ],
    totalCreditor: 2,
    totalDebt: 19900,
    weeklyRemainingPayments: 1,
    companyName: "Aybaz Trucks LLC98987896",
    upComingPayments: [
      {
        _id: "67001fdac61b1c2114edc914",
        status: "Upcoming",
        amount: 100,
        debtorId: "66f3a7f50d1c9d22d723cb1f",
        dueDate: "2024-10-25T00:00:00.000Z",
      },
    ],
  });
  const navigate = useNavigate();

  const getHomeData = async () => {
    const response = await GetDebtorSummery("66f3a7f50d1c9d22d723cb1f");
    if (response?.status === 200) {
      // setHomeData(response?.data?.data);
    }
  };

  useEffect(() => {
    getHomeData();
  }, []);

  return (
    <SideDrawer>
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
              value={homeData?.totalCreditor}
              color={Colors.SKY_BLUE}
            />
            <SummaryItem
              title="Total Debt"
              value={`$${homeData?.totalDebt}`}
              color={Colors.PURPLE}
            />
            <SummaryItem
              title="Weekly Payments Remaining"
              value={homeData?.weeklyRemainingPayments}
              color={Colors.RED}
            />
            <SummaryItem
              title="Saved Till Date"
              value="$33k"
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
