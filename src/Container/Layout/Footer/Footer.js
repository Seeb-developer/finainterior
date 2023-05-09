import React from 'react'
import { Link } from "react-router-dom";
import {
    FacebookIcon,
    LinkedinIcon,
    PinterestIcon,
    TwitterIcon,
    WhatsappIcon,
} from "react-share";


const Footer = () => {
    return (
        <div className='fixed bottom-0 w-full'>
            <div className="bg-black text-white pb-16 lg:pb-0 xl:pb-0">
                <div className="text-white mx-auto max-w-screen-2xl px-4 sm:px-10">
                    <div className="grid grid-cols-2 md:grid-cols-7 xl:grid-cols-12 gap-5 sm:gap-9 lg:gap-11 xl:gap-7 py-10 lg:py-16 justify-between">
                        <div className="pb-3.5 sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
                            <h3 className="text-md lg:leading-7 font-medium mb-4 sm:mb-5 lg:mb-6 pb-0.5">
                                Company
                            </h3>
                            <ul className="text-sm flex flex-col space-y-3">
                                <li className="flex items-baseline">
                                    {/* <Link to="/about"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            About Us
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/contact"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Contact us
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/blog"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Blog
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/services"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Service
                                        </p>
                                    {/* </Link> */}
                                </li>
                            </ul>
                        </div>
                        <div className="pb-3.5 sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
                            <h3 className="text-md lg:leading-7 font-medium mb-4 sm:mb-5 lg:mb-6 pb-0.5">
                                Top Category
                            </h3>
                            <ul className="text-sm lg:text-15px flex flex-col space-y-3">
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Landloard
                                        </p>
                                    {/* </Link> */}
                                </li>

                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Broker
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Buyer
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Seller
                                        </p>
                                    {/* </Link> */}
                                </li>
                            </ul>
                        </div>
                        <div className="pb-3.5 sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
                            <h3 className="text-md lg:leading-7 font-medium mb-4 sm:mb-5 lg:mb-6 pb-0.5">
                                My Account
                            </h3>
                            <ul className="text-sm lg:text-15px flex flex-col space-y-3">
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Dashboard
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            My Orders
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Recent Orders
                                        </p>
                                    {/* </Link> */}
                                </li>
                                <li className="flex items-baseline">
                                    {/* <Link to="/"> */}
                                        <p className="text-gray-100 inline-block w-full hover:text-emerald-500">
                                            Updated Profile
                                        </p>
                                    {/* </Link> */}
                                </li>
                            </ul>
                        </div>
                        <div className="pb-3.5 sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
                            <img src={"logo.png"} alt='logo' className='h-12'/>
                            <p className="leading-7 font-sans text-sm text-gray-100 mt-3">
                                <span>
                                    987 Andre Plain Suite High Street 838, <br /> Lake Hestertown,
                                    USA
                                </span>
                                <br />
                                <span>Tell: 02.356.1666</span>
                                <br />
                                <span>Email: ccruidk@test.com</span>
                            </p>
                        </div>
                    </div>
                    </div>

                    <hr className="hr-line hidden"></hr>

                    <div className="mx-auto w-full-2xl px-4 sm:px-10 bg-slate-100 shadow-sm border border-gray-50">
                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-5 sm:gap-9 lg:gap-11 xl:gap-7 py-8 items-center justify-between">
                            <div className="col-span-1 pl-2">
                                <span className="text-black text-base leading-7 font-medium block mb-2 pb-0.5">
                                    Follow Us
                                </span>
                                <ul className="text-sm flex">
                                    <li className="flex items-center mr-3 transition ease-in-out duration-500">
                                        <Link to="https://www.facebook.com">
                                            <p
                                                aria-label="Social Link"
                                                rel="noreferrer"
                                                target="_blank"
                                                className="block text-center mx-auto text-gray-500 hover:text-white"
                                            >
                                                <FacebookIcon size={34} round />
                                            </p>
                                        </Link>
                                    </li>
                                    <li className="flex items-center  mr-3 transition ease-in-out duration-500">
                                        <Link to="https://twitter.com">
                                            <p
                                                aria-label="Social Link"
                                                rel="noreferrer"
                                                target="_blank"
                                                className="block text-center mx-auto text-gray-500 hover:text-white"
                                            >
                                                <TwitterIcon size={34} round />
                                            </p>
                                        </Link>
                                    </li>
                                    <li className="flex items-center mr-3 transition ease-in-out duration-500">
                                        <Link to="https://www.pinterest.com">
                                            <p
                                                aria-label="Social Link"
                                                rel="noreferrer"
                                                target="_blank"
                                                className="block text-center mx-auto text-gray-500 hover:text-white"
                                            >
                                                <PinterestIcon size={34} round />
                                            </p>
                                        </Link>
                                    </li>
                                    <li className="flex items-center  mr-3 transition ease-in-out duration-500">
                                        <Link to="https://www.linkedin.com">
                                            <p
                                                aria-label="Social Link"
                                                rel="noreferrer"
                                                target="_blank"
                                                className="block text-center mx-auto text-gray-500 hover:text-white"
                                            >
                                                <LinkedinIcon size={34} round />
                                            </p>
                                        </Link>
                                    </li>
                                    <li className="flex items-center  mr-3 transition ease-in-out duration-500">
                                        <Link to="https://www.whatsapp.com">
                                            <p
                                                aria-label="Social Link"
                                                rel="noreferrer"
                                                target="_blank"
                                                className="block text-center mx-auto text-gray-500 hover:text-white"
                                            >
                                                <WhatsappIcon size={34} round />
                                            </p>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="col-span-1 text-center hidden lg:block md:block">
                                <p className="text-black text-base leading-7 font-medium block">
                                    Call Us Today!
                                </p>
                                <h5 className="text-2xl font-bold text-black leading-7">
                                    +012345-67900
                                </h5>
                            </div>
                            <div className="col-span-1 pr-2 hidden lg:block md:block">
                                <ul className="lg:text-right">
                                    <li className="text-2xl text-black first-letter:px-1 mb-2 md:mb-0 transition hover:opacity-80 inline-flex">
                                        {/* <img
                                            width="100px"
                                            height={55}
                                            className="w-full"
                                            src="https://images.unsplash.com/photo-1661347999781-24fa03a0d8e6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
                                            alt="payment method"
                                        /> */}
                                        Thanks For Visiting
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                {/* </div> */}

                <div className="mx-auto max-w-screen-2xl px-3 sm:px-10 flex justify-center py-4">
                    <h2 className="text-sm text-gray-100 leading-6">
                        Copyright 2022 @{" "}
                        <Link to="/">
                            <span
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-orange-400"
                            >
                                Arrange free
                            </span>
                        </Link>
                        , All rights reserved.
                    </h2>
                </div>
            </div>
        </div>
    )
}

export default Footer
