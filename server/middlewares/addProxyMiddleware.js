const { createProxyMiddleware } = require("http-proxy-middleware");
module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: process.env.REACT_APP_HAPS_MEDIA_BASE_URL,
      changeOrigin: true,
      onProxyRes: responseInterceptor(async (responseBuffer, proxyRes, req, res) => {
        const response = responseBuffer.jso('utf8'); // convert buffer to string
        return response.replace('Hello', 'Goodbye'); // manipulate response and return the result
      }),
    })
  );
};
