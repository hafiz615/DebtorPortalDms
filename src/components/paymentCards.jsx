import React from "react";

const PaymentCard = ({
  creditorName,
  amount,
  nextDueDate,
  upcomingPayment,
}) => {
  return (
    <div className="payment-card">
      <div className="card-header">
        <p>{creditorName}</p>
        <p>${amount}</p>
      </div>
      <div
        className="card-status-payment"
        style={{
          borderTopRightRadius: "10px",
          borderTopLeftRadius: "10px",
        }}
      >
        <p style={{ fontWeight: "700" }}>Next Due Date</p>
        <p>{nextDueDate}</p>
      </div>
      <div className="card-status-payment">
        <p style={{ fontWeight: "700" }}>Upcoming Payment</p>
        <p>${upcomingPayment}</p>
      </div>
    </div>
  );
};

export default PaymentCard;
