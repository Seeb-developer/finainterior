import React, { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import { Link, useParams } from "react-router-dom";
import { Divider, Skeleton, Steps } from "antd";

const OrderDetail = () => {
  let { slug } = useParams();

  const [OrderDetails, setOrderDetails] = useState();
  const [CustomerInvoiceLink, setCustomerInvoiceLink] = useState();
  const [SkeletonLoad, setSkeletonLoad] = useState(true);
  const [orderTimeline, setOrderTimeline] = useState([]);
  const [current, setCurrent] = useState(0);

  const skeletonArray = Array.from({ length: 5 }, (_, index) => index);

  const getAllOrderDetails = async () => {
    setSkeletonLoad(true);
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL + `product/getOrder/${slug}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        if (result.status === 200) {
          setOrderDetails(result);
          setOrderTimeline(result.order.timeline);
          setCurrent(result.order.timeline.length - 1);
          setCustomerInvoiceLink(result.order.invoice_path);
          setSkeletonLoad(false);
        }
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    getAllOrderDetails();
  }, []);

  const downloadFile = () => {
    if (CustomerInvoiceLink) {
      const link = document.createElement("a");
      link.href =
        process.env.REACT_APP_HAPS_MEDIA_BASE_URL + CustomerInvoiceLink;
      link.download = CustomerInvoiceLink.split("/"); // Specify the desired filename for the downloaded file
      link.target = "_blank"; // To open in a new tab for browsers that don't support download attribute
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      console.log("No Invoice");
    }
  };

  const items =
    OrderDetails &&
    OrderDetails.order.timeline.map((item) => ({
      title: `${
        item.status === "0"
          ? "Confirmed"
          : item.status === "1"
          ? "Dispatched"
          : item.status === "2"
          ? "Out for delivery"
          : "Delivered"
      }`,
      description: item.timeline,
    }));

  const steps = [
    {
      title: "Order Confirmed",
    },
    {
      title: "Dispatched",
    },
    {
      title: "Out for Delivery",
    },
    {
      title: "Delivered",
    },
  ];

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
  }

  return (
    <Dashboard>
      {SkeletonLoad ? (
        <div className="">
          {skeletonArray.map((index) => (
            <div key={index}>
              <Skeleton active={true} className="mt-2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="">
          {/* Header */}
          <div className="flex flex-col gap-3">
            <h1 className="text-gray-800 text-lg tracking-wide font-bold">
              Hi {OrderDetails && OrderDetails.order.customer_name}!
            </h1>
            <h1 className="text-xl md:text-xl lg:text-3xl text-black tracking-wide font-extrabold">
              Your order is{" "}
              {OrderDetails && OrderDetails.order.status === "0" ? (
                <span className="text-[#027100]">Confirmed!</span>
              ) : OrderDetails && OrderDetails.order.status === "1" ? (
                <span className="text-[#027100]">Dispatched!</span>
              ) : OrderDetails && OrderDetails.order.status === "2" ? (
                <span className="text-[#027100]">Out for delivery!</span>
              ) : (
                <span className="text-[#027100]">Delivered!</span>
              )}
            </h1>
            <h1 className="text-gray-700 text-sm md:text-base tracking-wider font-semibold">
              {OrderDetails && OrderDetails.order.status === "1"
                ? "Your order has been confirmed and will be delivered soon"
                : "Your order is being prepared with care. Please stay tuned!"}
            </h1>
          </div>
          <Divider />
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-gray-800 text-base tracking-wide font-bold">
                Order ID # {slug}
              </h1>
              <h1 className="text-gray-800 text-base tracking-wide font-bold">
                Order Date :{" "}
                <span className="font-medium">
                  {formatDate(OrderDetails && OrderDetails.order.order_date)}
                </span>
              </h1>
            </div>
            <button
              onClick={() =>
                downloadFile(OrderDetails && OrderDetails.order.invoice_path)
              }
              className="p-2 bg-[#FFE342] w-60 text-[#000] font-bold font-sans text-sm md:text-base tracking-widest rounded-full transition-all ease-in-out duration-300 hover:text-black hover:bg-white border-2 border-[#FFE342] uppercase flex justify-center items-center gap-2"
            >
              View Invoice
            </button>
          </div>
          <Divider />
          {/* Tracking Bar */}
          <div>
            <li className="text-gray-800 text-lg tracking-wide font-bold list-disc">
              Track your Order!
            </li>
            <Steps
              progressDot
              current={current}
              className="my-8"
              items={steps.map((step, index) => ({
                key: index,
                title: <p className="font-bold">{step.title}</p>,
                description:
                  index <= current ? orderTimeline[index].timeline : "",
              }))}
            />
          </div>
          <Divider />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 my-5 justify-center md:justify-start">
            <div className="flex flex-col gap-2">
              <h1 className="text-black text-sm md:text-base tracking-wider font-bold">
                Delivery Address
              </h1>
              <p className="text-xs md:text-sm tracking-wider">
                {OrderDetails && OrderDetails.order.customer_address}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-black text-sm md:text-base tracking-wider font-bold">
                Billing Address
              </h1>
              <p className="text-xs md:text-sm tracking-wider">
                {OrderDetails && OrderDetails.order.customer_address}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-black text-sm md:text-base tracking-wider font-bold">
                Payment Information
              </h1>
              <p className="text-xs md:text-sm tracking-wider">
                Cash on delivery
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-black text-sm md:text-base tracking-wider font-bold">
                Contact Help
              </h1>
              <div className="text-xs md:text-sm tracking-wider flex flex-col">
                <Link to="tel:+919834009243">(+91) 98340 09243</Link>
                <Link to="mailto:sales@hapspro.com">sales@hapspro.com</Link>
              </div>
            </div>
          </div>
          <Divider />
          {/* Product Overview */}
          <div className="flex flex-col md:flex-col lg:flex-row justify-between gap-10 md:gap-10 lg:gap-0">
            <div className="flex flex-col gap-5">
              {OrderDetails &&
                OrderDetails.product.map((el, i) => {
                  return (
                    <div className="flex gap-4" key={i}>
                      <Link to={`/single-product/${el.id}`}>
                        <img
                          src={
                            process.env.REACT_APP_HAPS_MEDIA_BASE_URL + el.image
                          }
                          alt=""
                          className="w-40 h-40 object-contain bg-slate-50 border"
                        />
                      </Link>
                      <div className="flex flex-col gap-3 relative">
                        <Link
                          to={`/single-product/${el.id}`}
                          className="text-black text-xs md:text-base tracking-wider font-bold"
                        >
                          {el.name}
                        </Link>
                        <p className="text-xs md:text-sm tracking-wider font-semibold">
                          ₹ {parseInt(el.actual_price)} /-
                        </p>
                        <p className="text-xs md:text-base tracking-wider absolute bottom-3">
                          Quantity :
                          <span className="font-semibold text-xs md:text-base">
                            {el.quantity}
                          </span>
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
            <div className="rounded border px-5 py-2">
              <h1 className="text-gray-800 text-lg tracking-wide font-bold">
                Order Summary
              </h1>
              <div className="mt-2">
                <div className="flex gap-16 items-center justify-between py-2 text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0 tracking-wider">
                  <p>Subtotal</p>
                  <p className="ml-auto flex-shrink-0 text-gray-500 font-bold">
                    ₹ {OrderDetails && OrderDetails.order.subtotal}
                  </p>
                </div>
                <div className="flex gap-16 items-center justify-between py-2 text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0 tracking-wider">
                  <p>Shipping Cost</p>
                  <p className="ml-auto flex-shrink-0 text-grey-700 font-bold">
                    Free
                  </p>
                </div>
                <div className="flex gap-16 items-center justify-between py-2 text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0 tracking-wider">
                  <p>Discount</p>
                  <p className="ml-auto flex-shrink-0 font-bold text-[#027100]">
                    {OrderDetails && OrderDetails.order.discount}
                  </p>
                </div>
                <Divider />
                <div className="flex gap-16 justify-between items-center text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0 tracking-wider">
                  <p>Order Total</p>
                  <p className="ml-auto flex-shrink-0 font-bold text-green-500">
                    ₹ {OrderDetails && OrderDetails.order.total}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Dashboard>
  );
};

export default OrderDetail;
