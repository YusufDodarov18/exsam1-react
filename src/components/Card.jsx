import { Box, Button, Typography } from "@mui/material";
import TimeToLeaveIcon from "@mui/icons-material/TimeToLeave";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Present from "./Present";
import car from "../assets/Car.png";
import SpeedIcon from "@mui/icons-material/Speed";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";

export default function Card() {
  const btnStyle = {
    bgcolor: "white",
    border: "1px solid #ccc",
    color: "black",
    borderRadius: "12px",
    textTransform: "none",
    fontSize: "14px",
  };

  return (
    <div className="bg-white w-95 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col mt-4 px-5 py-6">
      <section className="flex justify-between items-start gap-2">
        <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
          Skoda Octavia 1.6 MPI MT Active
        </Typography>

        <Box sx={{ display: "flex", gap: 1, color: "gray" }}>
          <FavoriteBorderIcon className="hover:text-red-500 cursor-pointer" />
          <TimeToLeaveIcon className="hover:text-black cursor-pointer" />
        </Box>
      </section>

      <section className="pt-2">
        <div>
          <div className="flex items-stretch gap-3 ">
            <Button color="error" variant="contained">
              Предложение дня
            </Button>
            <Typography sx={{ color: "red" }} variant="subtitle1">
              Выгода до 300 000 ₽
            </Typography>
          </div>
          <div className="pt-5 flex items-start justify-center ">
            <div>
              <Present text={"Оборудование"} span={"в подарок"} />
              <Present text={"КАСКО"} span={"в подарок"} />
              <Present text={"Комплект резины"} span={"в подарок"} />
            </div>
            <div>
              <img src={car} className="w-70 h-60" alt="" />
            </div>
          </div>
          <div className="flex justify-between items-center">
            <Typography variant="h6">от 1 615 000 ₽ </Typography>
            <Typography variant="h" sx={{ fontFamily: "sans-serif" }}>
              Кредит от 115 000 ₽/мес.
            </Typography>
          </div>
          <div className="flex justify-center gap-3 pt-3">
            <Button
              startIcon={<DirectionsCarIcon />}
              variant="outlined"
              sx={btnStyle}
            >
              115 л.с.
            </Button>

            <Button
              startIcon={<LocalGasStationIcon />}
              variant="outlined"
              sx={btnStyle}
            >
              5.3 л/100км
            </Button>

            <Button startIcon={<SpeedIcon />} variant="outlined" sx={btnStyle}>
              189 км/ч
            </Button>

            <Button
              startIcon={<FlashOnIcon />}
              variant="outlined"
              sx={btnStyle}
            >
              10,3 с
            </Button>
          </div>
          <div className="flex justify-center font-sans mt-5">
            <button
              className="
              relative px-7 py-3 text-sm uppercase text-white font-bold
              bg-red-600
              after:content-[''] after:absolute after:top-0 after:-right-5
              after:w-0 after:h-0
              after:border-t-[24px] after:border-b-[24px]
              after:border-l-[20px]
              after:border-t-transparent after:border-b-transparent
              after:border-l-red-600
            "
            >
              Резерв онлайн
            </button>
            <button
              className="
              relative px-7 py-3 text-sm uppercase text-white
              bg-zinc-800
              before:content-[''] before:absolute before:top-0 before:left-0
              before:w-0 before:h-0
              before:border-t-[24px] before:border-b-[24px]
              before:border-l-[20px]
              before:border-t-transparent before:border-b-transparent
              before:border-l-white
              after:content-[''] after:absolute after:top-0 after:-right-5
              after:w-0 after:h-0
              after:border-t-[24px] after:border-b-[24px]
              after:border-l-[20px]
              after:border-t-transparent after:border-b-transparent
              after:border-l-zinc-800
              hover:brightness-110
            "
            >
              Купить
            </button>

            <button
              className="
              relative px-7 py-3 text-sm uppercase text-white
              bg-zinc-400
              before:content-[''] before:absolute before:top-0 before:left-0
              before:w-0 before:h-0
              before:border-t-[24px] before:border-b-[24px]
              before:border-l-[20px]
              before:border-t-transparent before:border-b-transparent
              before:border-l-white
              after:content-[''] after:absolute after:top-0 after:-right-5
              after:w-0 after:h-0
              after:border-t-[24px] after:border-b-[24px]
              after:border-l-[20px]
              after:border-t-transparent after:border-b-transparent
              after:border-l-zinc-400
              hover:brightness-110
            "
            >
              Подробнее
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
