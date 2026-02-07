import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import { Button, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import GridViewIcon from "@mui/icons-material/GridView";
import SearchIcon from "@mui/icons-material/Search";
import Badge from "@mui/material/Badge";
import DropDown from "./DropDown";

const Header = () => {
  const pages = [
    {
      pathname: "Подбор авто",
      href: "/",
    },
    {
      pathname: "О компании",
      href: "/company",
    },
    {
      pathname: "Техцентр",
      href: "/technical",
    },
    {
      pathname: "Отзывы",
      href: "/reviews",
    },
    {
      pathname: "Контакты",
      href: "/contacts",
    },
  ];

  const location = useLocation();
  return (
    <div>
      <header className="bg-[#EFF0F0] py-2 flex justify-around items-center">
        <div className="hidden gap-2 md:flex">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
          >
            <path d="M536.5-503.5Q560-527 560-560t-23.5-56.5Q513-640 480-640t-56.5 23.5Q400-593 400-560t23.5 56.5Q447-480 480-480t56.5-23.5ZM480-186q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z" />
          </svg>
          <p>Россия, Москва, 38КМ МКАД, 6Бс1</p>
        </div>
        <div className="hidden gap-2 md:flex">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
          >
            <path d="M299.5-148Q234-176 185-225t-77-114.5Q80-405 80-480t28-140.5Q136-686 185-735t114.5-77Q365-840 440-840q21 0 40.5 2.5T520-830v82q-20-6-39.5-9t-40.5-3q-118 0-199 81t-81 199q0 118 81 199t199 81q118 0 199-81t81-199q0-11-1-20t-3-20h82q2 11 2 20v20q0 75-28 140.5T695-225q-49 49-114.5 77T440-120q-75 0-140.5-28ZM552-312 400-464v-216h80v184l128 128-56 56Zm168-288v-120H600v-80h120v-120h80v120h120v80H800v120h-80Z" />
          </svg>
          <p>Время работы: c 08:00 до 21:00</p>
        </div>
        <div className="hidden gap-2 md:flex items-center">
          <i class="fa-brands fa-whatsapp" style={{ color: "green" }}></i>
          <p>Whatsapp</p>
        </div>
        <div className="flex  gap-2 justify-between md:hidden ">
          <div>
            <p>+7 (800) 551-94-31</p>
          </div>
          <div>
            <p className="text-red-500 font-bold">
              <i class="fa-solid fa-phone"></i>Обратный звонок
            </p>
          </div>
        </div>
      </header>
      <div className="flex flex-row md:flex-col">
        <div className="flex justify-center items-center gap-5 px-10 py-10">
          <div className="flex justify-center items-center">
            <i
              class="fa-solid fa-bars"
              style={{ fontSize: "2rem", cursor: "pointer" }}
            ></i>
            <img src={logo} width={200} alt="" />
          </div>
          <div className="hidden md:block">
            <p className="font-bold">
              <span className="bg-[#CA0100] text-white font-black px-1 rounded-2xl py-1">
                10 лет
              </span>{" "}
              превосходим <br /> ваши ожидания
            </p>
          </div>
          <div className="hidden gap-3 md:flex">
            {pages.map((page, i) => (
              <Link to={page.href}>
                <Typography
                  variant="inherit"
                  style={{
                    fontFamily: "sans-serif",
                    fontWeight: 600,
                    color: location.pathname === page.href ? "red" : "",
                  }}
                >
                  {page.pathname}
                </Typography>
              </Link>
            ))}
          </div>
          <div>
            <div className="hidden items-center gap-3 md:flex">
              <i className="fa-brands fa-square-whatsapp text-4xl text-green-500"></i>
              <div>
                <h5 className="font-black text-[20px]">+7 (800) 551-94-31</h5>
                <p className="text-sm text-gray-500">+7 (495) 292-18-67</p>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <Button color="error" variant="contained">
              Обратный звонок
            </Button>
          </div>
        </div>
        <div className="flex justify-center gap-10">
          <DropDown text={"Каталог авто"} />
          <DropDown text={"Авто с пробегом"} />
          <DropDown text={"Кредит и рассрочка"} />
          <DropDown text={"Спецпредложения"} />
          <div className="hidden items-center md:flex">
            <p>Такси в кредит</p>
          </div>
          <div className="flex gap-4 items-center">
            <Badge badgeContent={4} color="error">
              <FavoriteBorderIcon />
            </Badge>
            <Badge badgeContent={13} color="error">
              <GridViewIcon />
            </Badge>
            <SearchIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
