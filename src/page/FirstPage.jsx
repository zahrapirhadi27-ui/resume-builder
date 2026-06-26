import React from "react";
import { Link } from "react-router";

const FirstPage = () => {
  return (
    <div className="flex mb-16 mt-16">
      <section className="pt-10 pb-10 w-1/2 ">
        <h2 className="text-[60px] font-semibold px-12.5">
          Your resume in <br /> three{" "}
          <span className="text-[#38b2ac]">easy</span> steps
        </h2>
        <p className="text-[#718096] mt-10 px-5">
          Resume builder tools that assemble well-formatted resume. Through{" "}
          <br />a resume builder, you can create a professional-looking resume
          in <br /> a few easy steps. This resume builder offer different
          template options,
          <br /> so you can select the template that best fits your needs and
          style.
        </p>
        <div>
          <div className="my-2.5 flex items-center gap-2 px-2.5">
            <button
              type="button"
              className="bg-bg-200 text-[16px] w-10 h-10 font-semibold rounded-md px-4"
            >
              1
            </button>
            <p className="text-[20px]">
              Select a template from our collection.
            </p>
          </div>

          <div className="my-2.5 flex items-center gap-2 px-2.5">
            <button
              type="button"
              className="bg-bg-200 text-[16px] w-10 h-10 font-semibold rounded-md px-4"
            >
              2
            </button>
            <p className="text-[20px]">
              Build you resume using our easy to use resume <br /> builder.
            </p>
          </div>

          <div className="my-2.5 flex items-center gap-2 px-2.5">
            <button
              type="button"
              className="bg-bg-200 text-[16px] w-10 h-10 font-semibold rounded-md px-4"
            >
              3
            </button>
            <p className="text-[20px]">Download your resume.</p>
          </div>
        </div>
      </section>

      <section className="w-1/2">
        <div>
          <img
            className="my-4 w-[512px] h-[512px]"
            src="./public/images (2).png"
          />
        </div>
        <Link
          to="/select-template"
          className="flex justify-center items-center w-[512px] border rounded-2xl bg-[#37b2ad] p-2 font-medium text-white dark:text-[#0036300] dark:bg-[#37b2ad]"
        >
          Select Template
        </Link>
      </section>
    </div>
  );
};

export default FirstPage;
