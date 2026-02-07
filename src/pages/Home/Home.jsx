import Brands from "../../components/Brands";
import Card from "../../components/Card";
import Carusel from "../../components/Carusel";
import { use, useState } from "react";
import Arrow from "../../components/Arrow";
import ImageCart from "../../components/ImageCart";
import img1 from "../../assets/a139c33ae8001b69468897acd423648976d9acba.jpg";
import img2 from "../../assets/4dddedd9ffe4cf8da3d2137bef7f909f41b65091.jpg";
// import img3 from "../../assets/a139c33ae8001b69468897acd423648976d9acba.jpg";
import img33 from "../../assets/img3.jpg";
import img5 from "../../assets/img5.jpg";
import img6 from "../../assets/img6.jpg";
import car from "../../assets/car2.jpg";
import img7 from "../../assets/d06f7c941e571e199d26ddaf8d7c7fbfb5239ccb.png";
import img8 from "../../assets/8a5bf95dbe15f756615a70bab353fad242ba2545.png";
import img9 from "../../assets/cdfdef82061421e98c6e8d7907b86733d68b5538.png";
import wing from "../../assets/wing.png";
import hideCar from "../../assets/hidecar.png";
import alifbank from "../../assets/alifbank.png";
import sber from "../../assets/sberbank.png";
import users from "../../assets/users.png";
import vtb from "../../assets/vtb.png";
import yandexLogo from "../../assets/yandex.png";
import googleLogo from "../../assets/google.png";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider as MuiSlider,
  TextField,
  Button,
  OutlinedInput,
  CardActionArea,
  CardMedia,
  CardContent,
  CardActions,
} from "@mui/material";
import Slider from "react-slick";
import CardRaiting from "../../components/CardRaiting";
import RatingCard from "../../components/RatingCart";
import { reviews } from "../Reviews/Reviews";
import Blog from "../../components/Blog";
import BasicTabs from "../../components/Tabs";
const names = ["Седан", "Хэтчбек", "Кроссовер", "Купе", "Универсал"];

function Home() {
  const [price, setPrice] = useState([0, 500]);
  const [type, setType] = useState([]);
  const [gear, setGear] = useState([]);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [packageSet, setPackageSet] = useState("");
  const [months, setMonths] = useState(6);

  return (
    <div>
      <div className="px-4 py-5">
        <Carusel />
      </div>

      <div className="bg-[#EFF0F0] py-8">
        <Brands />

        <Box
          sx={{
            maxWidth: 1100,
            mx: "auto",
            mt: 4,
            p: { xs: 2, md: 4 },
            bgcolor: "#fff",
            borderRadius: 3,
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          }}
        >
          <Typography variant="h6" mb={3}>
            🚗 Быстрый подбор авто
          </Typography>

          <Box mb={4}>
            <Typography fontSize={14} mb={1}>
              Цена:
              <b>
                {price[0]} – {price[1]} т
              </b>
            </Typography>
            <MuiSlider
              value={price}
              onChange={(e, v) => setPrice(v)}
              min={0}
              max={2000}
              color="error"
            />
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
              mb: 3,
            }}
          >
            <FormControl fullWidth>
              <InputLabel>Тип кузова</InputLabel>
              <Select
                multiple
                value={type}
                onChange={(e) => setType(e.target.value)}
                input={<OutlinedInput label="Тип кузова" />}
              >
                {names.map((n) => (
                  <MenuItem key={n} value={n}>
                    {n}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Коробка</InputLabel>
              <Select
                multiple
                value={gear}
                onChange={(e) => setGear(e.target.value)}
                input={<OutlinedInput label="Коробка" />}
              >
                {["Автомат", "Механика"].map((n) => (
                  <MenuItem key={n} value={n}>
                    {n}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Button
            fullWidth
            size="large"
            variant="contained"
            color="error"
            sx={{ borderRadius: 2 }}
          >
            Показать 73
          </Button>
        </Box>
      </div>
      <Box
        sx={{
          px: { xs: 2, md: 6 },
          py: "10px",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography variant="h4">Автомобили в наличии с ПТС</Typography>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
          </Box>
        </Box>
        <Box sx={{ marginTop: "20px" }}>
          <Button
            fullWidth
            size="large"
            variant="contained"
            color="error"
            sx={{ borderRadius: 2 }}
          >
            Показать еще
          </Button>
        </Box>
        <Box sx={{ paddingTop: "40px" }}>
          <Arrow text={"Наши подборки"} />
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: "18px",
            marginTop: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <ImageCart text={"Семейные автомобили"} src={img1} />
          <ImageCart text={"Автомобили для путешествий"} src={img2} />
          <ImageCart text={"Городские автомобили"} src={car} />
        </Box>
        <div className="w-full mt-20 flex flex-col md:flex-row justify-center items-center px-5 py-10 bg-gradient-to-r from-black via-red-600 to-black gap-10">
          <div className="flex-1 flex justify-center">
            <img
              className="w-64 md:w-80 lg:w-96 transform -scale-x-100"
              src={wing}
            />
          </div>
          <div className="flex-1 flex flex-col justify-center items-start gap-4 text-white">
            <Typography variant="h4" className="font-bold">
              Перебьем предложения от конкурентов!
            </Typography>

            <Typography variant="subtitle1">
              Скидки от{" "}
              <span className="text-blue-400 font-semibold">10 до 25%</span> на
              стоимость автомобиля
            </Typography>

            <div className="flex flex-col sm:flex-row justify-start items-stretch gap-2 w-full">
              <TextField
                sx={{ bgcolor: "white", borderRadius: 1 }}
                placeholder="Ваш телефон"
              />
              <Button
                sx={{
                  bgcolor: "black",
                  color: "white",
                  px: 4,
                  "&:hover": { bgcolor: "#222" },
                }}
              >
                Получить предложение
              </Button>
            </div>

            <p className="text-xs text-gray-300 mt-2">
              Нажимая кнопку “Отправить” Вы даете согласие на обработку своих
              персональных данных
            </p>
          </div>
        </div>
      </Box>
      <Box sx={{ paddingTop: "40px" }}>
        <Arrow text={"Спецпредложения"} />
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: "18px",
          marginTop: "14px",
          justifyContent: "center",
          flexWrap: "wrap",
          paddingBottom: "10px",
        }}
      >
        <ImageCart text={"Первый автомобиль"} src={img6} />
        <ImageCart text={"Семейный автомобиль"} src={img5} />
        <ImageCart text={"Экспресс-кредит"} src={img33} />
      </Box>

      <Box
        sx={{
          margin: "0 auto",
          bgcolor: "#f2f2f2",
          p: 3,
          borderRadius: 3,
          display: "flex",
          gap: 3,
          marginTop: "30px",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Box sx={{ flex: 2 }}>
          <Typography variant="h6" mb={2}>
            Заявка на автокредит
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              bgcolor: "#e0e0e0",
              p: 2,
              borderRadius: 2,
            }}
          >
            <FormControl fullWidth sx={{ bgcolor: "#fff" }}>
              <InputLabel>Марка</InputLabel>
              <Select
                value={brand}
                label="Марка"
                onChange={(e) => setBrand(e.target.value)}
              >
                <MenuItem value="Toyota">Toyota</MenuItem>
                <MenuItem value="BMW">BMW</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ bgcolor: "#fff" }}>
              <InputLabel>Модель</InputLabel>
              <Select
                value={model}
                label="Модель"
                onChange={(e) => setModel(e.target.value)}
              >
                <MenuItem value="Camry">Camry</MenuItem>
                <MenuItem value="X5">X5</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ bgcolor: "#fff" }}>
              <InputLabel>Комплектация</InputLabel>
              <Select
                value={packageSet}
                label="Комплектация"
                onChange={(e) => setPackageSet(e.target.value)}
              >
                <MenuItem value="Base">Base</MenuItem>
                <MenuItem value="Premium">Premium</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box
            sx={{
              height: 200,
              bgcolor: "#ddd",
              borderRadius: 3,
              mt: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* <Typography color="gray">Здесь картинка авто</Typography> */}
            <img src={hideCar} />
          </Box>

          <Box mt={4}>
            <Typography>
              Сумма кредита, руб: <b>{price.toLocaleString()}</b>
            </Typography>
            <MuiSlider
              value={price}
              min={0}
              max={3000000}
              step={50000}
              onChange={(e, v) => setPrice(v)}
              sx={{ color: "red" }}
            />

            <Typography mt={3}>
              Срок кредита, мес: <b>{months}</b>
            </Typography>
            <MuiSlider
              value={months}
              min={6}
              max={84}
              step={6}
              onChange={(e, v) => setMonths(v)}
              sx={{ color: "red" }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            flex: 1,
            bgcolor: "#fff",
            p: 3,
            borderRadius: 3,
          }}
        >
          <Typography variant="h6">Получить выгоду</Typography>

          <Typography variant="h5" color="red" fontWeight="bold" mb={2}>
            300 000 ₽
          </Typography>
          <TextField fullWidth label="Ваше имя" sx={{ mb: 2 }} />
          <TextField fullWidth label="Ваш телефон" sx={{ mb: 2 }} />
          <Button
            fullWidth
            size="large"
            sx={{
              bgcolor: "red",
              color: "#fff",
              "&:hover": { bgcolor: "#c40000" },
            }}
          >
            Получить предложение
          </Button>

          <Typography variant="caption" display="block" mt={2} color="gray">
            Нажимая кнопку, вы соглашаетесь на обработку персональных данных
          </Typography>
        </Box>
      </Box>

      <Box sx={{ marginTop: "40px" }}>
        <Arrow text={"Банки-партнеры"} />

        <Slider
          dots={false}
          infinite={true}
          speed={4000}
          slidesToShow={4}
          slidesToScroll={1}
          autoplay={true}
          autoplaySpeed={0}
          cssEase="linear"
        >
          {[img7, img8, img9, vtb, alifbank, sber].map((img, i) => (
            <Box
              sx={{
                bgcolor: "#fff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "10px",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                },
                marginTop: "22px",
              }}
              key={i}
            >
              <img
                src={img}
                style={{
                  maxWidth: "200px",
                  maxHeight: "60px",
                  objectFit: "contain",
                }}
              />
            </Box>
          ))}
        </Slider>
      </Box>
      <Box sx={{ paddingTop: "30px" }}>
        <Arrow text={"Нам доверяют"} />
        <Box
          sx={{
            display: "flex",
            gap: "18px",
            justifyContent: "center",
            marginTop: "50px",
            flexWrap: "wrap",
          }}
        >
          <CardRaiting
            title={"Сайт отзовик"}
            text1={"Название автосалона"}
            text2={"Рекомендуют 90%"}
          />
          <CardRaiting
            title={"Сайт отзовик"}
            text1={"Название автосалона"}
            text2={"Рекомендуют 90%"}
          />
          <CardRaiting
            title={"Сайт отзовик"}
            text1={"Название автосалона"}
            text2={"Рекомендуют 90%"}
          />
          <CardRaiting
            title={"Сайт отзовик"}
            text1={"Название автосалона"}
            text2={"Рекомендуют 90%"}
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 4,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <RatingCard
          logo={yandexLogo}
          title="Яндекс Карты"
          subtitle="Название автосалона"
          rating="4.5"
        />

        <RatingCard
          logo={googleLogo}
          title="Google Maps"
          subtitle="Название автосалона"
          rating="4.1"
        />
      </Box>
      <div className="flex justify-center flex-col items-center py-20">
        <Typography variant="h3">Отзывы</Typography>
        <Box
          sx={{
            display: "flex",
            marginTop: "30px",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "13px",
          }}
        >
          {reviews.slice(2, -1).map((item) => (
            <Box key={item.id}>
              <Box sx={{ maxWidth: 345 }}>
                <CardActionArea>
                  <CardMedia
                    component="img"
                    height="140"
                    image={item.image}
                    alt="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {item.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
                <CardActions>
                  <Button size="small" color="primary">
                    Подробнее
                  </Button>
                </CardActions>
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={{ mt: "30px" }}>
          <Button variant="contained" color="error">
            Показать еще
          </Button>
        </Box>
      </div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexDirection: "column",
          textAlign: "center",
          alignItems: "center",
          paddingBottom: "12px",
        }}
      >
        <Typography variant="h6">О компании</Typography>
        <Typography>
          Мы располагаем огромной торговой площадкой более 5000 квадратных
          метров, у нас в наличии не менее 200 <br /> автомобилей как
          отечественного, так и иностранного производства. В штате автосалона
          «Альтера» работают настоящие <br /> профессионалы, которые знают
          особенности каждого конкретного автомобиля.
        </Typography>
        <img className="w-200" src={users} />
      </Box>
      <Box>
        <Arrow text={"Блог"} />
        <div className="flex justify-center items-center gap-3 flex-wrap mt-10">
          <Blog
            title={
              "Тест Skoda Karoq Scout - городской карлик или настоящий скаут"
            }
            texts={"25 октября"}
          />
          <Blog
            title={
              "Тест Skoda Karoq Scout - городской карлик или настоящий скаут"
            }
            texts={"25 октября"}
          />
          <Blog
            title={
              "Тест Skoda Karoq Scout - городской карлик или настоящий скаут"
            }
            texts={"25 октября"}
          />
          <Blog
            title={
              "Тест Skoda Karoq Scout - городской карлик или настоящий скаут"
            }
            texts={"25 октября"}
          />
        </div>
      </Box>
      <div className="flex justify-center px-10">
        <BasicTabs />
      </div>
    </div>
  );
}

export default Home;
