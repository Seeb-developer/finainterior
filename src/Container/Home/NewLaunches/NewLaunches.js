import React from "react";
import Heading from "../../../Components/Heading/Heading";
import SectDescription from "../../../Components/Heading/SectDescription";
import Container from "../../Container";
import Card from "../Card/Card";
import Button from "../../../Components/Button/Button";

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

const NewLaunches = ({ className }) => {
  return (
    <Container>
      <Heading Heading="New Lauches" />
      <SectDescription SectDescription="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur similique obcaecati qui a dicta necessitatibus fugit, laboriosam ipsum numquam? Officia?" />
      {/* <div className="flex justify-center">
        <div className={`${className}`}>
          {images.map((el, i) => {
            return (
              <div key={i}>
                <Card data={el} ImageClassName="w-96 h-60 object-cover" />
              </div>
            );
          })}
        </div>
      </div> */}
      <div className="flex justify-center">
        <div className={`${className}`}>
          {images.map((el, i) => {
            return (
              <div key={i}>
                <Card data={el} ImageClassName="w-60 h-60 object-cover" />
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center py-10">
        <Button btnText="Shop Now" onClick={() => {}} />
      </div>
    </Container>
  );
};

export default NewLaunches;
