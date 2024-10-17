import React from "react";

import SideDrawer from "../components/drawer";
import CustomSlider from "../components/slider";
import PaymentCard from "../components/paymentCards";
import CreditorCard from "../components/creditorCards";
import TextButton from "../components/textButton";
import { Colors } from "../config/default";
import { Typography } from "@mui/material";
import { FONT_FAMILY } from "../constants/appConstatnts";
import { useNavigate } from "react-router-dom";

const commonTextStyles = {
  textAlign: "left",
  fontFamily: FONT_FAMILY,
  width: "40%",
  fontWeight: "600",
  m: "1rem 0rem",
};

function HomePage() {
  const navigate = useNavigate();
  const payments = [
    {
      creditorName: "ABC.LLC",
      amount: 20000,
      nextDueDate: "Sept 09, 2024",
      upcomingPayment: 2000,
    },
    {
      creditorName: "CNN.LLC",
      amount: 10000,
      nextDueDate: "Sept 09, 2024",
      upcomingPayment: 2000,
    },
    {
      creditorName: "FFN.LLC",
      amount: 50000,
      nextDueDate: "Sept 09, 2024",
      upcomingPayment: 2000,
    },
    {
      creditorName: "NIC.LLC",
      amount: 80000,
      nextDueDate: "Sept 09, 2024",
      upcomingPayment: 2000,
    },
  ];

  const creditors = [
    {
      status: "In Negotiation",
      totalDebt: 20000,
      remainingDebt: 8000,
      caseStatus: "Finalizing Contract",
    },
    {
      status: "Paused",
      totalDebt: 20000,
      remainingDebt: 12000,
      caseStatus: "Contract Sent",
    },
    {
      status: "In Negotiation",
      totalDebt: 20000,
      remainingDebt: 8000,
      caseStatus: "Finalizing Contract",
    },
    {
      status: "Paused",
      totalDebt: 20000,
      remainingDebt: 12000,
      caseStatus: "Contract Sent",
    },
  ];
  return (
    <SideDrawer>
      <div className="dashboard">
        <Typography sx={commonTextStyles}>Home</Typography>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <section className="summary">
            <div>
              <div className="summary-item">Total Creditors</div>
              <div
                className="summary-item"
                style={{
                  color: Colors.SKY_BLUE,
                  fontSize: "1.5rem",
                  textAlign: "center",
                }}
              >
                4
              </div>
            </div>
            <div>
              <div className="summary-item">Total Debt</div>
              <div
                className="summary-item"
                style={{
                  color: Colors.PURPLE,
                  fontSize: "1.5rem",
                  textAlign: "center",
                }}
              >
                $350k
              </div>
            </div>
            <div>
              <div className="summary-item">Weekly Payments Remaining</div>
              <div
                className="summary-item"
                style={{
                  color: Colors.RED,
                  fontSize: "1.5rem",
                  textAlign: "center",
                }}
              >
                30
              </div>
            </div>
            <div>
              <div className="summary-item">Saved Till Date</div>
              <div
                className="summary-item"
                style={{
                  color: Colors.DARK_GRAY,
                  fontSize: "1.5rem",
                  textAlign: "center",
                }}
              >
                $33k
              </div>
            </div>
          </section>
          <TextButton
            buttonText="Add New Creditor"
            backgroundColor={Colors.PURPLE}
            hoverColor={Colors.PURPLE}
            onClick={() => navigate("/createCase")}
            height="2.5rem"
          />
        </div>

        <Typography sx={commonTextStyles}>Upcoming Payments</Typography>
        <section className="upcoming-payments">
          {/* <CustomSlider> */}
          {payments?.map((payment, index) => (
            <PaymentCard key={index} {...payment} />
          ))}
          {/* </CustomSlider> */}
        </section>

        <Typography sx={commonTextStyles}>Creditor List</Typography>
        <section className="creditor-list">
          {/* <CustomSlider> */}
          {creditors?.map((creditor, index) => (
            <CreditorCard key={index} {...creditor} />
          ))}
          {/* </CustomSlider> */}
        </section>
      </div>
    </SideDrawer>
  );
}

export default HomePage;
