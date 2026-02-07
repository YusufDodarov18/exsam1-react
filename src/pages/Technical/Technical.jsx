import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import React from "react";

const cards = [
  {
    id: 1,
    title: "Кузовной ремонт",
    description:
      "Современное оборудование позволяет осуществлять кузовной ремонт любой сложности. Работаем только с качественными материалами от проверенных поставщиков.",
  },
  {
    id: 2,
    title: "Слесарный ремонт",
    description:
      "Выполняем как текущий, так и капитальный слесарный ремонт, в том числе обслуживание силовой установки..",
  },
  {
    id: 3,
    title: "Шиномонтаж",
    description:
      "Своевременная замена резины необходима для безаварийной езды. Ориентируемся на пробег, состояние резины и время года.",
  },
  {
    id: 4,
    title: "Диагностика",
    description:
      "Качественная диагностика позволяет выявить не только имеющиеся проблемы, но и предупредить возможные, поэтому процедура проводится в плановом порядке.",
  },
  {
    id: 5,
    title: " Замена масла",
    description:
      "Это необходимая процедура, значительно увеличивающая ресурс двигателя, а также позволяющая минимизировать негативные последствия использования некачественного топлива.",
  },
  {
    id: 6,
    title: "Техническое бслуживание",
    description:
      "Это обеспечивают бесперебойную работу основных узлов и агрегатов ТС.",
  },
  {
    id: 7,
    title: "Сход-развал",
    description:
      "Процедура обеспечивает устойчивость автомобиля на дороге. Проводится планово или в связи с нарушениями управляемости.",
  },
  {
    id: 8,
    title: "Подбор запчастей",
    description:
      "Надёжность автомобиля напрямую зависит от качества запчастей. Услуга позволяет подобрать качественную деталь, подходящую к конкретному автомобилю.",
  },
  {
    id: 9,
    title: "Продление страховых полисов",
    description:
      "Мы подберём честную компанию, предлагающую страховку по адекватным ценам. Это позволит избежать попадания в мошеннические схемы.",
  },
];

export default function Technical() {
  const [selectedCard, setSelectedCard] = React.useState(0);
  return (
    <div className="flex justify-center flex-col items-center gap-10 py-20">
      <Typography variant="h3">Техцентр</Typography>
      <Typography>
        Специалисты нашего автосервиса имеют огромный опыт в обслуживании
        автомобилей разных <br /> производителей, новых и с пробегом, поэтому в
        короткие сроки способны обнаружить и исправить <br />
        любую поломку. Все работы проводятся в соответствии с рекомендациями
        производителей.
      </Typography>
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "repeat(auto-fill, minmax(150px, 1fr))",
              sm: "repeat(auto-fill, minmax(200px, 1fr))",
              md: "repeat(auto-fill, minmax(250px, 1fr))",
            },
          }}
        >
          {cards.map((card, index) => (
            <Card
              key={card.id}
              sx={{
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
              }}
            >
              <CardActionArea
                onClick={() => setSelectedCard(index)}
                data-active={selectedCard === index ? true : undefined}
                sx={{ height: "100%" }}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <Box sx={{ width: 30, height: 5, bgcolor: "red" }} />
                    <Typography variant="h6" component="div">
                      {card.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {card.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      </Box>
    </div>
  );
}
