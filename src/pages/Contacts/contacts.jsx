import Info from "../../components/Info";
import location from "../../assets/location.png";
import enterprise from "../../assets/enterprise.jpg";
import { Typography } from "@mui/material";

const Contacts = () => {
  return (
    <div className="flex  justify-center px-20 flex-col py-20">
      <h1 className="font-bold text-3xl">Контакты</h1>
      <div className="flex justify-center">
        <div className="flex justify-center items-center gap-20 flex-wrap py-20">
          <Info
            icon={`fa-solid fa-phone text-red-500`}
            text1={`+7 (800) 551-94-31`}
            text2={`+7 (495) 292-18-67`}
            title={`Телефон`}
          />
          <Info
            icon={`fa-solid fa-location-dot text-red-500`}
            title={`Адрес`}
            text1={`Россия, Москва, 38КМ МКАД, 6Бс1`}
            text2={`GPS: 55.597068, 37.511805`}
          />
          <Info
            icon={`fa-solid fa-location-arrow text-red-500`}
            title={`Как проехать`}
            text1={`от МКАД (внутренняя сторона)`}
            text2={`от МКАД (внешняя сторона) из области, из центра`}
          />
        </div>
      </div>
      <div className="bg-amber-700 w-50 md:w-full">
        <img
          className="w-full h-70 object-cover md:h-100"
          src={location}
          alt="location"
        />
      </div>
      <div className="flex justify-between flex-col gap-6 md:flex-row items-center pt-30">
        <div className="">
          <Typography variant="h5">О компании</Typography>
          <p>
            Мы располагаем огромной торговой площадкой более 5000 <br />{" "}
            квадратных метров, у нас в наличии не менее 200 автомобилей как{" "}
            <br />
            отечественного, так и иностранного производства. В штате автосалона{" "}
            «Альтера» работают настоящие профессионалы, которые знают <br />
            особенности каждого конкретного автомобиля.
          </p>
        </div>
        <div>
          <img src={enterprise} className="w-200 h-80" alt="" />
        </div>
      </div>
    </div>
  );
};
export default Contacts;
