import { Box, Typography, Rating } from "@mui/material";

export default function RatingCard({ logo, title, subtitle, rating }) {
  return (
    <Box
      sx={{
        flex: 1,
        bgcolor: "#fff",
        borderRadius: 3,
        p: { xs: 2, md: 3 },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <img src={logo} alt="" style={{ width: 160, height: 32 }} />

        <Box>
          <Typography fontWeight={600}>{title}</Typography>

          <Typography variant="body2" color="gray">
            {subtitle}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Rating value={4} readOnly size="small" />
            <Typography variant="caption" color="gray">
              Рекомендуют 90%
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          bgcolor: "#4CAF50",
          color: "#fff",
          borderRadius: 2,
          px: 2,
          py: 1,
          fontWeight: "bold",
          fontSize: { xs: 16, md: 20 },
          minWidth: 56,
          textAlign: "center",
        }}
      >
        {rating}
      </Box>
    </Box>
  );
}
