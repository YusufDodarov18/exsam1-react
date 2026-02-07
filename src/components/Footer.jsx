import { Select, Typography } from "@mui/material";
import Info from "./Info";
import Ul from "./Ul";
import MultipleSelectChip from "./Select";
import yandex from "../assets/yandex.png";

function Footer() {
  return (
    <footer className="bg-[#262626] text-white pt-10 pb-10 px-5 md:px-20">
      <header className="border-b border-white mb-10">
        <ul className="flex flex-wrap justify-center md:justify-between font-bold gap-5 md:gap-10 py-5 text-sm md:text-base">
          <li className="hover:text-red-500 cursor-pointer transition">
            Каталог авто
          </li>
          <li className="hover:text-red-500 cursor-pointer transition">
            Авто с пробегом
          </li>
          <li className="hover:text-red-500 cursor-pointer transition">
            Кредит и рассрочка
          </li>
          <li className="hover:text-red-500 cursor-pointer transition">
            Спецпредложения
          </li>
          <li className="hover:text-red-500 cursor-pointer transition">
            Такси в кредит
          </li>
        </ul>
      </header>

      <footer className="flex flex-col md:flex-row justify-between gap-10 md:gap-20">
        <div>
          <header className="flex justify-between items-center mb-5 flex-wrap gap-3">
            <div className="flex gap-5 items-center">
              <h6 className="font-bold text-lg">Каталог авто</h6>
              <p className="text-red-500 underline cursor-pointer hover:text-white transition">
                Подробнее
              </p>
            </div>
            <p className="text-red-500 underline cursor-pointer hover:text-white transition">
              Карта сайта
            </p>
          </header>
          <div className="flex flex-wrap gap-5 md:gap-10">
            <Ul
              text1={"Kia"}
              text2={`Hyundai`}
              text3={`Skoda`}
              text4={"Volkswagen"}
              text5={"Toyota"}
              text6={"Brilliance"}
            />
            <Ul
              text1={"Kia"}
              text2={`Hyundai`}
              text3={`Skoda`}
              text4={"Volkswagen"}
              text5={"Toyota"}
              text6={"Brilliance"}
            />
            <Ul
              text1={"Kia"}
              text2={`Hyundai`}
              text3={`Skoda`}
              text4={"Volkswagen"}
              text5={"Toyota"}
              text6={"Brilliance"}
            />
            <Ul
              text1={"Great"}
              text2={`Wall`}
              text3={`Haima`}
              text4={"Haval"}
              text5={"Honda"}
              text6={"JAC"}
            />
            <Ul
              text1={"Lifan"}
              text2={`Mazda`}
              text3={`Mitsubishi`}
              text4={"Nissan"}
              text5={"Opel"}
              text6={"Peugeot"}
            />
            <Ul
              text1={"Ravon"}
              text2={`Renault`}
              text3={`SsangYong`}
              text4={"Suzuki"}
              text5={"UAZ"}
              text6={"Zotye"}
            />
          </div>
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-lg mb-3">Кредит и рассрочка</h3>
          <Ul
            text1={"Экспресс-кредит"}
            text2={`Семейный`}
            text3={`Автомобиль`}
            text4={"Первый автомобиль"}
            text5={"Работникам медицины"}
            text6={"Рассрочка Trade-in"}
          />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg underline mb-5">Контакты</h3>
          <div className="flex flex-col gap-5">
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
            <MultipleSelectChip />
          </div>
        </div>
      </footer>
      <footer className="bg-[#1B1B1B] mt-10 w-full px-2">
        <div className="flex items-center flex-col gap-6 px-10 py-5 md:flex-row">
          <div>
            <Typography>
              © 2021 Автосалон "ABC AUTO". Официальный дилер
            </Typography>
            <div className="flex justify-between gap-2">
              <p>Политика конфиденциальности</p>
              <p>Пользовательское соглашение</p>
            </div>
          </div>
          <div className="flex items-center">
            <p>
              Обращаем Ваше внимание на то, что данный интернет-сайт носит
              исключительно <br /> информационный характер и ни при каких
              условиях не является публичной офертой,
              <br /> определяемой положениями Статьи 437 Гражданского кодекса
              Российской Федерации.
            </p>
            <br />
          </div>
          <div>
            <img src={yandex} alt="" />
          </div>
        </div>
      </footer>
    </footer>
  );
}

export default Footer;
