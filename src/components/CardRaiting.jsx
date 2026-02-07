import { Box, Button, Typography, Rating, Stack } from "@mui/material";

function CardRaiting({ title, text1, text2 }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        bgcolor: "#fff",
        p: 3,
        borderRadius: 3,
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
        },
        minWidth: 250,
        maxWidth: 300,
        mx: "auto",
      }}
    >
      <Box sx={{ mb: 2, textAlign: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography sx={{ color: "gray", fontSize: 14 }}>{text1}</Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography sx={{ fontWeight: 500 }}>{text2}</Typography>

        <Stack spacing={1}>
          <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
        </Stack>

        <Button
          variant="contained"
          color="success"
          sx={{
            minWidth: 50,
            fontWeight: "bold",
            borderRadius: 2,
          }}
        >
          4.5
        </Button>
      </Box>
    </Box>
  );
}

export default CardRaiting;
