import { Box, Button, Typography } from "@mui/material";

export default function ImageCart({ src, text }) {
  return (
    <Box
      sx={{
        width: 300,
        height: 200,
        borderRadius: 3,
        backgroundImage: `url(${src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "end",
        p: 2,
        color: "white",
      }}
    >
      <Typography>{text}</Typography>
      <Button color="error" variant="contained">
        Посмотреть
      </Button>
    </Box>
  );
}
