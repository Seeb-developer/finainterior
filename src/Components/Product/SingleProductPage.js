import React from "react";
import { useParams } from "react-router-dom";

const SingleProductPage = () => {
  const { slug } = useParams();

  return (
    <div>
      <p>{console.log(slug)}</p>
    </div>
  );
};

export default SingleProductPage;
