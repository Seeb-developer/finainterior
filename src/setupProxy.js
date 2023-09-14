const { createProxyMiddleware } = require("http-proxy-middleware");
module.exports = function (app) {
  app.use(
    "/admin",
    createProxyMiddleware({
      target: process.env.REACT_APP_HAPS_API_BASE_URL,
      changeOrigin: true,
      //   onProxyRes: responseInterceptor(
      //     async (responseBuffer, proxyRes, req, res) => {
      //         console.log(res);
      //     //   const response = responseBuffer.json(); // convert buffer to string
      //     //   response.new_key = "Modified KEY";
      //     //   return response; // manipulate response and return the result
      //     }
      //   ),
    })
  );
};
