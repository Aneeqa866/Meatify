import "../styles/Products.css";
import vealImg from "../assets/Layer 2.png";
import poultryImg from "../assets/layer 3.png";
import goatImg from "../assets/Vector (1).png";
import lambImg from "../assets/Group 25.png";
import group51 from "../assets/Group 51.png";
import group52 from "../assets/Group 52.png";
import group53 from "../assets/Group 53.png";
import Production from "../components/Production";
import Steak from "../assets/steak.png";
import group327 from "../assets/Group 327.png";
import lambleg from "../assets/lambleg.png";
import drumstick from "../assets/drumstick.png";  



function Products() {

  // Array of animals (you can expand later)
  const animals = [
    { id: 1, name: "Veal", image: vealImg },
    { id: 2, name: "Poultry", image: poultryImg },
    { id: 3, name: "Goat", image: goatImg },
    { id: 4, name: "Lamb", image: lambImg },
  ];

  const productImages = [
    { 
      id: 1, 
      image: Steak,
      title: "UNDERCUT STEAK",
      description: "Experience the taste of premium\nquality beef for perfect and\ndelicious steaks"
    },
    { id: 2,
      image:lambleg,
      title:"LAMB LEG",
      description:"Premium quality lamb leg to ensure\nthe highest standards of\nexcellence"
     },
    { id: 3, 
      image: drumstick,
     title:"DRUM STICKS",
     description:"Easy to cook, high in protein\nand best quality in affordable rates\n for you."
     },
  ];


  return (
    <>
    <div className="products-page"
      id="products" style={{ 
      backgroundImage: `url(${group327})`, 
      backgroundSize: 'cover', 
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>


      {/* Title */}
      <h1 className="title">EXPLORE THE RANGE</h1>

      {/* 🐄 Animals Section */}
      <div className="animal-container">
        {animals.map((animal) => (
          <div key={animal.id} className="animal-card">
            <img src={animal.image} alt={animal.name} />
            <h3>{animal.name}</h3>
          </div>
        ))}
      </div>

      <div className="product-images-container">
        <div className="product-text">
          <h2>Our Premium cuts!</h2>
          <p>
            Our products guarantee a real treat.<br/> Around the clock, our employees are <br/>dedicated to provide this experience.
          </p>
        </div>
        <div className="product-cards">
        {productImages.map((product) => (
          <div key={product.id} className="product-image-card">
            <img src={product.image} alt={`Product ${product.id}`} />
            {product.title && (
              <div className="product-text-container">
                <div className="product-title">{product.title}</div>
                <div className="product-description">{product.description}</div>
              </div>
            )}
          </div>
        ))}
        </div>
      </div>
    </div>
    <Production />
    </>
  );
}



export default Products;