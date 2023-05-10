import React from "react";
import Heading from "../../../Components/Heading/Heading";
import SectDescription from "../../../Components/Heading/SectDescription";
import Container from "../../Container";

const images = [
  { img: "1.png", name: "Sofa Setssss" },
  { img: "2.png", name: "Beds" },
  { img: "3.png", name: "Dining Table Sets" },
  { img: "2.png", name: "Sofa Cum Beds" },
  { img: "5.png", name: "TV Units" },
  { img: "8.png", name: "Book Shelves" },
  { img: "2.png", name: "Coffee Tables" },
  { img: "8.png", name: "Study Tables" },
  { img: "2.png", name: "Home Decor" },
  { img: "3.png", name: "Home Furninshing" },
];

const TopPick = ({ className }) => {
  return (
    <Container>
      <Heading Heading="Top Picks For You" />
      <SectDescription SectDescription="Furniture That Defines You" />
      <div className="flex justify-center">
        <div className={`${className}`}>
          {images.map((el, i) => {
            return (
              <div key={i}>
                <img
                  src={el.img}
                  alt="Image Not Avialable"
                  className="rounded-md w-60"
                />
                <figcaption className="font-semibold text-center">
                  {el.name}
                </figcaption>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
};

export default TopPick;
