import { Box } from "@mui/material";

const CardImage = ({image}) => {
  return (
    <Box
      sx={{
        bgcolor: "#EFF0F0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      <img src={image} alt="" />
    </Box>
  );
}

export default CardImage
