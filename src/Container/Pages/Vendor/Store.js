import { Skeleton, Tabs, Tooltip, message } from "antd";
import React, { useEffect, useState } from "react";
import Heart from "react-heart";
import { AiFillStar } from "react-icons/ai";
import { BsBagCheck } from "react-icons/bs";
import { Link, useParams } from "react-router-dom";
import Loader from "../../../Components/Loader/Loader";
import { GiSofa } from "react-icons/gi";
import ProductListingCard from "../../../Components/Product/ProductListingCard";

const Store = () => {
  let { slug } = useParams();
  const skeletonArray = Array.from({ length: 5 }, (_, index) => index);
  const [SkeletonLoad, setSkeletonLoad] = useState(true);
  const [Wishlist, setWishlist] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const [StoreCategory, setStoreCategory] = useState([]);
  const [StoreProducts, setStoreProducts] = useState([]);
  const GetStoreDetails = async (status) => {
    setSkeletonLoad(status);
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        `brand/getBrandBySlug/haps-pro`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        if (result.status === 200) {
          setStoreCategory(result.data.categories);
          setStoreProducts(result.data.products);
          setSkeletonLoad(false);
        }
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    GetStoreDetails(true);
  }, []);

  const handleHeartClick = async (id) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
      product_id: id,
      customer_id: localStorage.getItem("CID"),
    });

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL + "wishlist/wishlistcreate",
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        console.log(result);
        if (result.status === 200) {
          GetStoreDetails(false);
          success();
        }
      })
      .catch((error) => console.log("error", error));
  };
  const success = () => {
    messageApi.success("Added To Wishlist!");
  };
  const deleted = () => {
    messageApi.error("Removed From Wishlist!");
  };
  const handleDeleteWishlist = async (el) => {
    var requestOptions = {
      method: "DELETE",
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        `wishlist/deletewishlist/${el.whishlist_id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        console.log(result);
        if (result.status === 200) {
          GetStoreDetails(false);
          deleted();
          // setLoading(false);
        }
      })
      .catch((error) => console.log("error", error));
  };

  const items = [
    {
      key: "1",
      label: (
        <>
          {StoreCategory.map((label, i) => (
            <p className="font-[400] tracking-wider text-lg" key={i}>
              {label.title}
            </p>
          ))}
        </>
      ),
      children: (
        <>
          <ProductListingCard
            ProductCardData={StoreProducts}
            handleDeleteWishlist={handleDeleteWishlist}
            handleHeartClick={handleHeartClick}
            categorySlug={slug}
            skeletonArray={skeletonArray}
            SkeletonLoad={SkeletonLoad}
          />
        </>
      ),
    },
  ];

  return (
    <div>
      {contextHolder} 
      {/* Banner */}
      <div>
        <div className="relative w-full h-[262px] sm:w-full sm:h-[293px] md:w-full md:h-[500px] mobile-listintg-card">
          <img
            src="/images/banner/5.jpg"
            alt=""
            className="max-w-full max-h-[262px] sm:max-w-full sm:max-h-[293px] md:max-w-full md:max-h-[500px] hover:scale-100 ease-in-out duration-500 hover:overflow-hidden object-cover absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%]"
          />
        </div>
      </div>
      {/* Profile */}
      <div className="flex items-center gap-10 my-10 mx-2 md:mx-10 lg:mx-20">
        <div className="">
          <img
            src="/logo.png"
            alt=""
            className="w-40 h-40 object-contain bg-gray-200 rounded-full"
          />
        </div>
        <div>
          <h1 className="text-xl md:text-xl lg:text-3xl text-black tracking-wide font-extrabold">
            Orient Furniture
          </h1>
          <h1 className="text-base text-gray-800 tracking-wide font-semibold">
            Orient Furniture{" "}
          </h1>
        </div>
      </div>
      {/* Category Tabs */}
      <div className="my-10 mx-2 md:mx-10 lg:mx-20">
        <Tabs defaultActiveKey="1" items={items} />
      </div>
    </div>
  );
};

export default Store;
