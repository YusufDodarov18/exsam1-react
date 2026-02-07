import ScrollDown from "./components/ScrollDown";
import Layout from "./layout/routes";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Layout />
      <ScrollDown />
    </div>
  );
}

export default App;
