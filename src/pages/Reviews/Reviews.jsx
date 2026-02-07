import { Box, Typography } from "@mui/material";
import reviewslogo from "../../assets/reviewslogo.png";
import men from "../../assets/399aac18840afaf3bef970278549492b5fcec8bd.png";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";

export const reviews = [
  {
    id: 1,
    title: "Сергей Васильев",
    description:
      "«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...",
    image: reviewslogo,
  },
  {
    id: 2,
    title: "Сергей Васильев",
    description:
      "«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...",
    image: men,
  },
  {
    id: 3,
    title: "Сергей Васильев",
    description:
      "«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...",
    image: reviewslogo,
  },
  {
    id: 4,
    title: "Сергей Васильев",
    description:
      "«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...",
    image: reviewslogo,
  },
  {
    id: 5,
    title: "Сергей Васильев",
    description:
      "«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...",
    image: reviewslogo,
  },
  {
    id: 6,
    title: "Сергей Васильев",
    description:
      "«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...",
    image: reviewslogo,
  },
];

const Reviews = () => {
  return (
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
        {reviews.map((item) => (
          <Box key={item.id}>
            <Card sx={{ maxWidth: 345 }}>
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
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {item.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
              <CardActions>
                <Button size="small" color="primary">
                  Подробнее
                </Button>
              </CardActions>
            </Card>
          </Box>
        ))}
      </Box>
      <Box sx={{ mt: "30px" }}>
        <Button variant="contained" color="error">
          Показать еще
        </Button>
      </Box>
    </div>
  );
};

export default Reviews;
