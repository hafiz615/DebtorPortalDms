import React, { useState } from "react";
import TextButton from "./textButton";
import { Colors } from "../config/default";
import { FONT_FAMILY } from "../constants/appConstatnts";

const Prompt = ({
  title,
  description,
  onConfirm,
  onCancel,
  buttonName,
  disabled,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenPrompt = () => setIsOpen(true);
  const handleClosePrompt = () => setIsOpen(false);

  const handleConfirm = () => {
    onConfirm();
    handleClosePrompt();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    handleClosePrompt();
  };

  return (
    <div>
      <TextButton
        buttonText={buttonName}
        backgroundColor={Colors.PURPLE}
        hoverColor={Colors.PURPLE}
        borderRadius="10px"
        marginTop="1rem"
        width="95%"
        height="2rem"
        padding="1.5rem 0rem"
        onClick={handleOpenPrompt}
        disabled={disabled}
      />

      {isOpen && (
        <div onClick={handleCancel} style={styles.overlay}>
          <div style={styles.container}>
            <h2 style={styles.title}>{title}</h2>
            <p style={styles.description}>{description}</p>
            <div style={styles.buttonContainer}>
              <button onClick={handleCancel} style={styles.cancelButton}>
                Cancel
              </button>
              <button onClick={handleConfirm} style={styles.confirmButton}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  container: {
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    width: "300px",
    textAlign: "center",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    fontFamily: FONT_FAMILY,
    marginBottom: "10px",
  },
  description: {
    fontSize: "14px",
    marginBottom: "20px",
    fontFamily: FONT_FAMILY,
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  cancelButton: {
    padding: "8px 16px",
    backgroundColor: "#ddd",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontFamily: FONT_FAMILY,
  },
  confirmButton: {
    padding: "8px 16px",
    backgroundColor: Colors.PURPLE,
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontFamily: FONT_FAMILY,
  },
};

export default Prompt;
