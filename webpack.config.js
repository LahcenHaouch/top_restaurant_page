export default {
  mode: "development",
  entry: "./src/index.html",
  output: {
    module: true,
  },
  devServer: {
    watchFiles: ["./src/index.html"],
  },
};
