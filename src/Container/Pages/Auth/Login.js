import React from "react";
import { FcGoogle } from "react-icons/fc";
import Button from "../../../Components/Button/Button";

const Login = ({ onRegister }) => {
  // const onFinish = (values) => {
  //   console.log("Success:", values);
  // };
  // const onFinishFailed = (errorInfo) => {
  //   console.log("Failed:", errorInfo);
  // };

  return (
    <div className="flex flex-col md:flex-row lg:flex-row xl:flex-row">
      <div className="w-full md:2/3 lg:2/3 xl:2/3 hidden md:block lg:block xl:block">
        <img src="/images/login/login.jpg" alt="" className=" rounded-lg" />
      </div>
      <div className="w-full md:2/3 lg:2/3 xl:2/3">
        <section className="bg-gray-50 dark:bg-gray-900">
          <div className="">
            <div className="w-full bg-white">
              <div className="px-6 space-y-4 md:space-y-6 pt-10">
                <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
                  Login Via OTP
                </h1>
                <p className="font-semibold text-gray-700">
                  Track your order, create wishlist & more
                </p>
                <form className="space-y-4 md:space-y-6" action="/">
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Your Mobile No
                    </label>
                    <input
                      type="email"
                      name="Mobile No"
                      id="Mobile"
                      className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                      placeholder="Mobile No"
                      required
                    />
                  </div>
                  <div className="flex items-center justify-end">
                    <a
                      href="/"
                      className="text-sm font-medium text-primary-600 hover:text-black hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <Button
                    type="submit"
                    btnText="Login"
                    className="w-full rounded-sm"
                  />
                  <p className="text-sm font-light text-gray-500">
                    Don’t have an account yet?{" "}
                    <button
                      onClick={onRegister}
                      className="font-medium text-primary-600 hover:text-black hover:underline"
                    >
                      Sign up
                    </button>
                  </p>
                </form>
              </div>
              <div className="flex flex-col justify-center mt-36">
                <div className="border-b mx-5 border-gray-900" />

                <div className="flex justify-center gap-3 items-center mt-2">
                  <p className="text-gray-800 font-semibold">
                    Or Continue With
                  </p>
                  <button>
                    <FcGoogle size={25} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
