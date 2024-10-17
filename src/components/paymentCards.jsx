import React from "react";
import { formatDate } from "../config/common";

const PaymentCard = ({ companyName, paymentData, index }) => {
  return (
    <div className="payment-card">
      <div className="card-header">
        <p>{companyName}</p>
        <p>${paymentData[index]?.amount}</p>
      </div>
      <div
        className="card-status-payment"
        style={{
          borderTopRightRadius: "10px",
          borderTopLeftRadius: "10px",
        }}
      >
        <p style={{ fontWeight: "700" }}>Next Due Date</p>
        <p>{formatDate(paymentData[index]?.dueDate)}</p>
      </div>
      <div className="card-status-payment">
        <p style={{ fontWeight: "700" }}>Upcoming Payment</p>
        <p>${paymentData[index]?.amount}</p>
      </div>
    </div>
  );
};

export default PaymentCard;
