import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import SubCategoryCards from "../../Home/CategoryCards/SubCategoryCards";
import BestDeal2 from "../../Home/BestDeal/BestDeal2";
import CategoryPageCarousal from "../../../Components/Carousal/CategoryPageCarousal";
import Heading from "../../../Components/Heading/Heading";
import Container from "../../Container";
import TopBargains from "../../Home/BestDeal/TopBargains";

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
          setSelectedSubCategoryData(result.HomeZone_Sub_Category[0].slug);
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

  useEffect(() => {
    getSubCategoryPageData();
  }, [key]);

  // const capitalizedText =
  //   SelectedSubCategoryData &&
  //   SelectedSubCategoryData.split("-")
  //     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  //     .join(" ");

  return (
    <Container>
      <CategoryPageCarousal
        SubCategoryBanners={Banners}
        SkeletonLoad={SkeletonLoad}
      />
      <hr className="border-t-[0.5px] border-gray-200 mx-2 md:mx-10 lg:mx-20 xl:mx-20 mt-5" />
      <div className="my-10">
        <Heading spanHeading={SubCategoryData && SubCategoryData.Data.slug} />
        <SubCategoryCards
          data={SubCategoryData.HomeZone_Sub_Category}
          SelectedSubCategoryData={SelectedSubCategoryData}
          setSelectedSubCategoryData={setSelectedSubCategoryData}
          skeletonArray={skeletonArray}
          SkeletonLoad={SkeletonLoad}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-x-[30px] md:gap-x-[50px] lg:gap-x-[100px] xl:gap-x-[100px] gap-y-4 cursor-pointer"
        />
      </div>
      <div className="p-2">
        <p className="text-xl md:text-2xl lg:text-3xl font-extrabold text-gray-800">
          {slug
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")}
        </p>
        <hr className="my-2" />
        <TopBargains
          bestDealData={BestDealData}
          skeletonForBestDealArray={skeletonForBestDealArray}
          SkeletonLoad={SkeletonLoad}
        />
      </div>
      <hr className="border-t-[0.5px] border-gray-200 mx-2 md:mx-10 lg:mx-20 xl:mx-20" />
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
