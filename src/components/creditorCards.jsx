import React from "react";

const CreditorCard = ({ status, totalDebt, remainingDebt }) => {
  return (
    <div className="creditor-card">
      <div className="card-status">
        <p>Status</p>
        <p>{status}</p>
      </div>
      <div className="card-status">
        <p>Total Debt</p>
        <p>${totalDebt}</p>
      </div>
      <div className="card-status">
        <p>Remaining Debt</p>
        <p>${remainingDebt}</p>
      </div>
    </div>
  );
};

export default CreditorCard;
