import ScrollToTop from "react-scroll-to-top";

function ScrollDown() {
  return (
    <ScrollToTop
      smooth
      top={150}
      style={{
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        backgroundColor: "#24b55c",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    />
  );
}

export default ScrollDown;
