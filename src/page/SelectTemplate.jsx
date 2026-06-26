import React from "react";
import Header from "../Component/Header";
import { Link } from "react-router";
function SelectTemplate() {
  return (
    <div className="pb-20">
      <Header />
      <div className="flex justify-center gap-16 pt-10 items-center ">
        <div to="/create-template" className="w-95 h-49.5">
          <h1 className="text-6xl ">
            Select a <span className="text-[#3bb2ae]">Template</span> from the
            list
          </h1>
        </div>
        <Link
          to="/creat-template"
          className=" grid grid-cols-3 gap-10 justify-center items-center "
        >
          <img
            className="w-49.5 h-74.5 border rounded-xl"
            src="./public/img1.png"
            alt=""
          />
          <img
            className="w-49.5 h-74.5 border rounded-xl"
            src="./public/img2.png"
            alt=""
          />
          <img
            className="w-49.5 h-74.5 border rounded-xl"
            src="./public/img3.png"
            alt=""
          />

          <img
            className="w-49.5 h-74.5 border rounded-xl"
            src="./public/img6.png"
          />
          <img
            className="w-49.5 h-74.5 border rounded-xl"
            src="./public/img5.png"
            alt=""
          />
        </Link>
      </div>
    </div>
  );
}

export default SelectTemplate;
