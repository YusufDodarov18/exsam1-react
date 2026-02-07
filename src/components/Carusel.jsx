import { Button, Image, tokens } from "@fluentui/react-components";
import {
  Carousel,
  CarouselCard,
  CarouselNav,
  CarouselNavButton,
  CarouselNavContainer,
  CarouselViewport,
  CarouselSlider,
} from "@fluentui/react-components";

const CARDS = [
  {
    image:
      "https://media.istockphoto.com/id/518590341/photo/collection-of-3d-colourful-vehicles.jpg?s=612x612&w=0&k=20&c=E3gTcI36gLfbaQ3cs_qVGZvY_fiKQb4yFWqiOGhQ1iY=",
    title: "Tesla Model S",
  },
  {
    image:
      "https://media.sketchfab.com/models/f3f82f01759a473b8e5110a628582658/thumbnails/1d1d239ebfcd41e4bc76e5204fac268c/9879d4afe1b649ce897c6d5e003ce6b1.jpeg",
    title: "BMW X5",
  },
  {
    image:
      "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA2L3Jhd3BpeGVsX29mZmljZV8zNV9waG90b19vZl9hX3N1cGVyY2FyX2luX2JsYWNrX2NvbG9yX2lzb2xhdGVkX19lMmU5MTQ3MC1kMGE2LTQ2MDQtOTIyNi0xNzQwNTk5MmY3MDBfMS5qcGc.jpg",
    title: "Audi R8",
  },
];

const BannerCard = ({ imageSrc, title, index }) => {
  return (
    <CarouselCard
      style={{
        position: "relative",
        height: "450px",
        textAlign: "left",
        overflow: "hidden",
        borderRadius: "10px",
      }}
      aria-label={`${index + 1} of ${CARDS.length}`}
      id={`slide-${index}`}
    >
      <Image
        fit="cover"
        src={imageSrc}
        role="presentation"
        style={{ width: "100%", height: "100%" }}
      />

      <div
        style={{
          position: "absolute",
          left: "10%",
          top: "25%",
          background: tokens.colorNeutralBackground1,
          padding: "18px",
          maxWidth: "280px",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            marginBottom: "8px",
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: "0.95rem", marginBottom: "12px" }}>
          Современный автомобиль с высокими характеристиками и комфортом для
          любого водителя.
        </div>
        <Button size="small" appearance="primary">
          Подробнее
        </Button>
      </div>
    </CarouselCard>
  );
};

const Carusel = () => (
  <Carousel
    groupSize={1}
    circular
    announcement={(index, totalSlides) =>
      `Carousel slide ${index + 1} of ${totalSlides}`
    }
  >
    <CarouselViewport>
      <CarouselSlider>
        {CARDS.map((card, index) => (
          <BannerCard
            key={index}
            imageSrc={card.image}
            title={card.title}
            index={index}
          />
        ))}
      </CarouselSlider>
    </CarouselViewport>

    <CarouselNavContainer
      layout="inline"
      autoplayTooltip={{ content: "Autoplay", relationship: "label" }}
    >
      <CarouselNav>
        {(index) => (
          <CarouselNavButton aria-label={`Carousel Nav Button ${index + 1}`} />
        )}
      </CarouselNav>
    </CarouselNavContainer>
  </Carousel>
);

export default Carusel;
