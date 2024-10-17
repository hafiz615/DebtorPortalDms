import React from "react";

const CreditorCard = ({ creditorData, index }) => {
  return (
    <div className="creditor-card">
      <div className="card-status">
        <p>Status</p>
        <p>{creditorData[index]?.status}</p>
      </div>
      <div className="card-status">
        <p>Total Debt</p>
        <p>${creditorData[index]?.totalDebt}</p>
      </div>
      <div className="card-status">
        <p>Remaining Debt</p>
        <p>${creditorData[index]?.remaining}</p>
      </div>
    </div>
  );
};

export default CreditorCard;
