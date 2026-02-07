import { Box, Button, Typography } from "@mui/material";
import enterprice from "../../assets/enterprise.jpg";
import img2 from "../../assets/osxkskxw9id83.png";
import Arrow from "../../components/Arrow";
import alifbank from "../../assets/alifbank.png";
import sber from "../../assets/sberbank.png";
import vtb from "../../assets/vtb.png";
import CardImage from "../../components/CardImage";

function ListItem({ children }) {
  return (
    <li style={{ marginBottom: "0.5rem", lineHeight: 1.6 }}>{children}</li>
  );
}

function Company() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          px: { xs: 3, md: 10 },
          py: { xs: 10, md: 10 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            lineHeight: 1.8,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
            О компании
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Официальный дилер Азимут Варшавка предлагает широкий выбор
            автомобилей различных цветов и комплектаций на самых выгодных
            условиях. На территории автосалона <br /> представлено свыше двухсот
            новых автомобилей и с пробегом. Среди ассортимента представленных
            автомобилей встречаются наиболее популярные представители
            европейского, <br /> азиатского и российского производства. Для
            каждого клиента в нашем автосалоне предоставляется полная
            персональная консультация по любому из представленных автомобилей.{" "}
            <br /> Подробнее о представленных в салоне моделях Вы можете узнать
            на сайте и у наших менеджеров.
          </Typography>

          <Typography sx={{ fontWeight: "bold" }}>
            Выбирая автосалон Азимут Варшавка Вы получаете:
          </Typography>
          <Box component="ul" sx={{ pl: 3, listStyleType: "disc", mb: 2 }}>
            <ListItem>Самые выгодные цены на автомобили в Москве;</ListItem>
            <ListItem>
              Возможность выбора автомобилей более чем из двухсот моделей
              различных цветов и комплектаций;
            </ListItem>
            <ListItem>
              Приобретение автомобилей с пробегом, прошедших предпродажную
              подготовку и юридическую экспертизу;
            </ListItem>
            <ListItem>Быстрое и качественное оформление документов;</ListItem>
            <ListItem>
              Высокий уровень сервиса и индивидуальный подход;
            </ListItem>
            <ListItem>
              Выгодное приобретение автомобиля по программам Trade-in и
              утилизация;
            </ListItem>
            <ListItem>
              Сотрудничество с самыми крупными банками Москвы, предлагающими
              наиболее выгодные условия кредитования;
            </ListItem>
            <ListItem>
              Участие в программах льготного кредитования «Семейный автомобиль»,
              «Первый автомобиль» и льготное условия для медицинских работников;
            </ListItem>
            <ListItem>
              Акции и подарки от автосалона при покупке автомобиля.
            </ListItem>
          </Box>

          <Typography sx={{ mb: 2 }}>
            Все вопросы о наличии, цветах и комплектациях автомобилей, а также
            по работе автосалона Вы всегда можете узнать по телефону, указанному
            на сайте, а также при помощи формы обратной связи.
          </Typography>

          <Box component="ul" sx={{ pl: 3, listStyleType: "disc" }}>
            <ListItem>
              Мы ценим каждого клиента и гарантируем высокий уровень сервиса!
            </ListItem>
            <ListItem>
              Азимут Варшавка — с нами Вам покорятся все направления!
            </ListItem>
          </Box>
        </Box>
      </Box>
      <Box>
        <Arrow text={"Фото автосалона"} />
        <section className="flex justify-between mt-10 items-center gap-3 pb-10">
          <img className="w-120 h-60" src={enterprice} alt="" />
          <img className="w-120 h-60" src={enterprice} alt="" />
          <img className="w-120 h-60" src={enterprice} alt="" />
        </section>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <img src={img2} alt="" className="mb-10 mt-10" />
      </Box>
      <Box>
        <Arrow text={"Банки-партнеры"} />
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: "12px",
            px: "22px",
            py: "30px",
          }}
        >
          <CardImage image={sber} />
          <CardImage image={vtb} />
          <CardImage image={alifbank} />
          <CardImage image={sber} />
        </Box>
      </Box>
    </Box>
  );
}

export default Company;
