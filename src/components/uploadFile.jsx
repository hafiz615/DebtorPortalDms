import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Grid, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { Colors } from "../config/default";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import UploadIcon from "../assets/Upload icon.png";

export default function UploadFile({ type }) {
  const [files, setFiles] = useState([]);

  const onDrop = (acceptedFiles) => {
    const pdfFiles = acceptedFiles?.filter(
      (file) => file?.type === "application/pdf"
    );

    setFiles((prevFiles) => [...prevFiles, ...pdfFiles]);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "application/pdf",
    multiple: true,
  });

  const removeFile = (file) => {
    setFiles((prevFiles) => prevFiles.filter((f) => f.name !== file.name));
  };

  return (
    <Grid
      sx={{
        padding: "20px",
        textAlign: "center",
        height: { xs: "auto", md: "45vh" },
        border: `1px solid ${Colors.LIGHT_GRAY}`,
        borderRadius: "5px",
        width: "85%",
        marginTop: "1rem",
      }}
    >
      <Typography
        sx={{ textAlign: "center", fontFamily: FONT_FAMILY, mt: "10px" }}
      >
        {type === "mca"
          ? "You can upload MCA Contracts"
          : "You can upload Bank Statements"}
      </Typography>
      <Grid
        container
        style={{
          alignItems: "center",
          marginTop: "1rem",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Grid
          {...getRootProps()}
          sx={{
            border: "2px dashed #cccccc",
            borderRadius: "8px",
            padding: "20px",
            cursor: "pointer",
            backgroundColor: Colors.LIGHT_BLUE,
            width: { xs: "100%", md: "50%" },
            height: "30vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontFamily: FONT_FAMILY,
          }}
        >
          <input {...getInputProps()} />
          <img src={UploadIcon} height={70} width={80} alt="Uplpoad Icon" />
          <p>
            Drag & drop files or{" "}
            <span style={{ color: Colors.PURPLE, textDecoration: "underline" }}>
              Browse
            </span>
          </p>
          <p style={{ fontSize: "12px", color: Colors.DARK_GRAY }}>
            Supported format: PDF
          </p>
        </Grid>
        {files?.length === 0 && (
          <Grid sx={{ width: { xs: "100%", md: "50%" }, padding: "20px" }}>
            <Typography sx={{ textAlign: "center", fontFamily: FONT_FAMILY }}>
              No files uploaded yet.
            </Typography>
          </Grid>
        )}
        {files?.length > 0 && (
          <Grid
            sx={{
              display: "flex",
              flexDirection: "column",
              width: { xs: "100%", md: "50%" },
              height: "25vh",
              padding: "20px",
            }}
          >
            <Typography sx={{ textAlign: "center", fontFamily: FONT_FAMILY }}>
              Uploaded
            </Typography>
            <Grid
              sx={{
                padding: "20px",
                height: "100%",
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
              {files?.map((file, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    border: `1px solid ${Colors.GREEN}`,
                    borderRadius: "4px",
                    padding: "10px",
                    marginBottom: "10px",
                    backgroundColor: Colors.LIGHT_BLUE,
                    fontSize: fonts.SMALL,
                    fontFamily: FONT_FAMILY,
                  }}
                >
                  <span>{file.name}</span>
                  <IconButton
                    onClick={() => removeFile(file)}
                    aria-label="delete"
                    size="small"
                  >
                    <DeleteIcon
                      fontSize="small"
                      style={{ color: Colors.RED }}
                    />
                  </IconButton>
                </div>
              ))}
            </Grid>
          </Grid>
        )}
      </Grid>
    </Grid>
  );
}
