import React from "react";
import Heading from "../../../Components/Heading/Heading";
import SectDescription from "../../../Components/Heading/SectDescription";
import Container from "../../Container";
import Card from "../Card/Card";

const images = [
  { img: "8.png", name: "Sofa Sets", slug: "gfjshdfgsdfyg" },
  { img: "2.png", name: "Beds", slug: "hjkfsduisdbnbas" },
  { img: "3.png", name: "Dining Table Sets", slug: "45fg546redger" },
  { img: "2.png", name: "Sofa Cum Beds", slug: "0897sdfkjsf" },
  { img: "5.png", name: "TV Units", slug: "230948ljknsfsd" },
  { img: "8.png", name: "Book Shelves", slug: "sdkjf873er" },
  { img: "2.png", name: "Coffee Tables", slug: "345fdsf/dfdf" },
  { img: "8.png", name: "Study Tables", slug: "dkfjs987689" },
  { img: "2.png", name: "Home Decor", slug: "^%$khjkjhsdfs" },
  { img: "3.png", name: "Home Furninshing", slug: "(*7jhgvxndc/)" },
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
                <Card data={el} ImageClassName="w-60 h-60 object-cover" />
              </div>
            );
          })}
        </div>
      </div>
      <div></div>
    </Container>
  );
};

export default TopPick;
