import { Box, Button, Typography } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";

export default function Arrow({text}) {
  return (
    <section className="flex justify-between px-10">
      <Typography variant="h5">{ text}</Typography>
      <Box>
        <Button variant="contained" disabled>
          <KeyboardArrowLeftIcon />
        </Button>
        <Button variant="contained" color="error">
          <KeyboardArrowRightIcon />
        </Button>
      </Box>
    </section>
  );
}
