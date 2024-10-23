import React from "react";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";

const CustomTextField = ({
  label,
  value,
  onChange,
  suffix,
  placeholder,
  readOnly,
}) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          fontFamily: FONT_FAMILY,
        }}
      >
        {label && (
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: fonts.SMALL,
              fontWeight: "bold",
              fontFamily: FONT_FAMILY,
            }}
          >
            {label}
          </label>
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontFamily: FONT_FAMILY,
        }}
      >
        <input
          type="text"
          readOnly={readOnly}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            width: "100%",
            marginRight: suffix ? "8px" : "0",
          }}
        />
        {suffix && <span>{suffix}</span>}
      </div>
    </div>
  );
};

export default CustomTextField;
