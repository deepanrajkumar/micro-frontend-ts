import HtmlWebpackPlugin from "html-webpack-plugin";
import path from "path";
import webpack from "webpack";
const ModuleFederationPlugin = webpack.container.ModuleFederationPlugin;

export default {
  entry: ["./src/index.tsx"],
  mode: "development",
  devServer: { port: 3000, historyApiFallback: true },
  output: { publicPath: "auto", clean: true },
  resolve: { extensions: [".ts", ".tsx", ".js"] },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "shell",
      filename: "remoteEntry.js",
      remotes: {
        auth: "mfeauth@http://localhost:3001/remoteEntry.js",
        dashboard: "mfedashboard@http://localhost:3002/remoteEntry.js",
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.2.0", eager: true },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.2.0",
          eager: true,
        },
        "react-router-dom": { singleton: true, requiredVersion: "^6.20.0" },
        "@mui/material": { singleton: true, requiredVersion: "^5.14.18" },
        "@mui/icons-material": { singleton: true, requiredVersion: "^5.14.18" },
        "@emotion/react": { singleton: true, requiredVersion: "^11.11.1" },
        "@emotion/styled": { singleton: true, requiredVersion: "^11.11.1" },
        "styled-components": { singleton: true, requiredVersion: "^6.1.1" },
      },
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
};
