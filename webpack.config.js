// import path from "node:path";
// import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  mode: "development",
  entry: "./src/index.html",
  // devtool: "eval-source-map",
  output: {
    module: true,
  },
  devServer: {
    watchFiles: ["./src/index.html"],
  },
  // plugins: [
  //   new HtmlWebpackPlugin({
  //     template: "./src/in.html",
  //   }),
  // ],
  // module: {
  //   rules: [
  //     {
  //       test: /\.css$/i,
  //       use: ["style-loader", "css-loader"],
  //     },
  //     {
  //       test: /\.html$/i,
  //       use: ["html-loader"],
  //     },
  //     {
  //       test: /\.(png|svg|jpg|jpeg|gif)$/i,
  //       type: "asset/resource",
  //     },
  //   ],
  // },
};
