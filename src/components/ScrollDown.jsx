import { CircleArrow as ScrollUpButton } from "react-scroll-up-button";

function ScrollDown() {
  return (
    <div>
      <ScrollUpButton
        StopPosition={0}
        ShowAtPosition={150}
        EasingType="easeOutCubic"
        AnimationDuration={500}
        style={{
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: "24px",
          color: "white",
          backgroundColor: "#24b55c",
          border: "2px solid black",
          padding: "2",
        }}
        ToggledStyle={{
          right: "20px",
          bottom: "50px",
        }}
      />
    </div>
  );
}

export default ScrollDown;
