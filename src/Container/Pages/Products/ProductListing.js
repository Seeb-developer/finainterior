import React from "react";
import Container from "../../Container";
import ProductListingCard from "../../../Components/Product/ProductListingCard";

const CardData = [
  {
    img: "/images/topSelling/001.png",
    name: "Elegent Office Sofa",
    price: "50000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/002.png",
    name: "3 Seater Leather Sofa",
    price: "90000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/003.png",
    name: "Gray Modular Sofa",
    price: "69000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/004.png",
    name: "2 seater Fabric Sofa",
    price: "65000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/005.png",
    name: "Off-White Fabric Sofa",
    price: "84000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/006.png",
    name: "Elegent Leather Sofa",
    price: "78000",
    slug: "sffdsdf3435345&567",
  },
];

const ProductListing = () => {
  return (
    <Container className="bg-white md:bg-slate-50 lg:bg-slate-50 xl:bg-slate-50">
      <div>
        <div>
          <ProductListingCard CardData={CardData} />
        </div>
      </div>
    </Container>
  );
};

export default ProductListing;
