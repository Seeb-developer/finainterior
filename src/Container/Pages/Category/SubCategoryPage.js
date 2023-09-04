import React, { useEffect, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import SubCategoryCards from "../../Home/CategoryCards/SubCategoryCards";
import BestDeal2 from "../../Home/BestDeal/BestDeal2";
import CategoryPageCarousal from "../../../Components/Carousal/CategoryPageCarousal";
import Heading from "../../../Components/Heading/Heading";
import Container from "../../Container";
import TopBargains from "../../Home/BestDeal/TopBargains";
import { Divider } from "antd";
import Banner from "../../Home/Banner/Banner";

const SubCategoryPage = () => {
  let { slug } = useParams();
  const location = useLocation();
  const key = `${slug}-${location.pathname}`;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);

  const [SkeletonLoad, setSkeletonLoad] = useState(true);
  const skeletonArray = Array.from({ length: 8 }, (_, index) => index);
  const skeletonForBestDealArray = Array.from(
    { length: 10 },
    (_, index) => index
  );

  const [SubCategoryData, setSubCategoryData] = useState("");
  const [SelectedSubCategoryData, setSelectedSubCategoryData] = useState([]);
  const [Banners, setBanners] = useState([]);

  const getSubCategoryPageData = async () => {
    setSkeletonLoad(true);
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        `admin/getHomeZoneAppliancesById/${slug}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        if (result.status === 200) {
          setSubCategoryData(result);
          setSubCategoryName(result.HomeZone_Sub_Category[0].title);
          // setSelectedSubCategoryData(
          //   SelectedSubCategoryData
          //     ? SelectedSubCategoryData
          //     : result.HomeZone_Sub_Category[0].slug
          // );
          getAllProducts(result.HomeZone_Sub_Category[0].slug);
          setBanners(result.Banners);
          getBestDeals(result.Data.id);
          setSkeletonLoad(false);
        }
      })
      .catch((error) => console.log("error", error));
  };

  const [BestDealData, setBestDealData] = useState([]);

  const getBestDeals = async (id) => {
    setSkeletonLoad(true);
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        `admin/getBestHomeZoneAppliancesDeals/${id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        if (result.status === 200) {
          setBestDealData(result.data);
          setSkeletonLoad(false);
        }
      })
      .catch((error) => console.log("error", error));
  };

  const [OfferBanner, setOfferBanner] = useState();
  const getBanners = async () => {
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL + "Offers/getOffersById/16",
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.warn(result);
        if (result.status === 200) {
          setOfferBanner(result.offers);
        }
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    getSubCategoryPageData();
    getBanners();
  }, [key]);

  // const capitalizedText =
  //   SelectedSubCategoryData &&
  //   SelectedSubCategoryData.split("-")
  //     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  //     .join(" ");

  const [ProductCardData, setProductCardData] = useState([]);
  const [SubCategoryName, setSubCategoryName] = useState("");

  const getAllProducts = async (id) => {
    setSkeletonLoad(true);
    setSelectedSubCategoryData(id);
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
      customer_id: localStorage.getItem("CID"),
    });

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        `product/getProductByHomeCategoryId/${id}`,

      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        if (result.status === 200) {
          setProductCardData(result.data);
          setSkeletonLoad(false);
        }
      })
      .catch((error) => console.log("error", error));
  };

  const sectionRef = useRef(null);

  const scrollToSection = () => {
    if (sectionRef.current) {
      const sectionPosition = sectionRef.current.offsetTop;
      window.scrollTo({
        top: sectionPosition,
        behavior: "smooth", // Optional: Add smooth scrolling effect
      });
    }
  };

  return (
    <Container>
      <CategoryPageCarousal
        SubCategoryBanners={Banners}
        SkeletonLoad={SkeletonLoad}
      />
      {/* <hr className="border-t-[0.5px] border-gray-200 mx-2 md:mx-10 lg:mx-20 xl:mx-20 mt-5" /> */}
      <div className="mt-4">
        <Heading
          className="prompt-font tracking-widest "
          spanHeading={SubCategoryData && SubCategoryData.Data.slug}
        />
        <div className="flex justify-center">
          <p className="w-full md:w-1/2 text-sm md:text-base text-center">
            Discover a world of elegance and functionality for your home with
            our meticulously crafted interior products, designed to reflect your
            unique taste and elevate your living experience.
          </p>
        </div>
      </div>
      <div className="sticky top-[110px] md:top-20 z-10 bg-white">
        <div className="">
          <SubCategoryCards
            data={SubCategoryData.HomeZone_Sub_Category}
            SelectedSubCategoryData={SelectedSubCategoryData}
            setSelectedSubCategoryData={setSelectedSubCategoryData}
            getAllProducts={(slug) => getAllProducts(slug)}
            skeletonArray={skeletonArray}
            SkeletonLoad={SkeletonLoad}
            setSubCategoryName={setSubCategoryName}
            scrollToSection={scrollToSection}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-x-[30px] md:gap-x-[50px] gap-y-4 cursor-pointer"
          />
        </div>
        <div id="scroll-here" />
      </div>
      <Divider className="border-t border-gray-200" />
      <div className="p-2" ref={sectionRef}>
        <h1 className="text-xl md:text-2xl font-semibold">
          {SubCategoryName} :
        </h1>
        <TopBargains
          bestDealData={ProductCardData}
          skeletonForBestDealArray={skeletonForBestDealArray}
          SkeletonLoad={SkeletonLoad}
        />
      </div>
      <hr className="border-t-[0.5px] border-gray-200 mx-2 md:mx-10 lg:mx-20 xl:mx-20" />
      <Banner bannerImage={OfferBanner} className="mx-2 xl:mx-0" />
      <BestDeal2
        bestDealData={BestDealData}
        skeletonForBestDealArray={skeletonForBestDealArray}
        SkeletonLoad={SkeletonLoad}
        slug={SubCategoryData && SubCategoryData.Data.slug}
      />
    </Container>
  );
};

export default SubCategoryPage;
