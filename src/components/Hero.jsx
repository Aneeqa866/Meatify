
import "../styles/Hero.css";


function Hero() {
    return (
        <div className="hero">
            <h1>PAKISTAN'S NUMBER 1 MEAT SUPPLIER!</h1>
            <div className="text-align">
            <p>
                We Stand for Sustainable Service.Quality is our core competence <br />
                and our tradition makes us rich in experience! Satisfying the tastebuds of our <br />
                meat consumer everyday.
            </p>
            </div>
            {/* <img src={meatImg} alt="meat" className="hero-img" /> */}
        </div>
    );
}

export default Hero;