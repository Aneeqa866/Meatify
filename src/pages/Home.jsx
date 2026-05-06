import Hero from "../components/Hero";
import Clients from "../components/Clients";
import Features from "../components/Features";
import "../styles/Home.css"

function Home() {


  return (
    <>
      <div className="home-container" id="home">
        <Hero />
        <div className="hide-on-tablet-and-below">
          <Clients />
        </div>
      </div>
      <div className="show-on-tablet-and-below">
        <Clients />
      </div>
      <Features />
    </>

  );
}

export default Home;