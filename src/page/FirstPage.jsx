import React from 'react'

const FirstPage = () => {
  return (
    <div className="flex mb-16 mt-16">
      <div className="pt-10 pb-10 ">
        <h2 className="text-[60px] font-semibold">
          Your resume in three <span className="text-[#38b2ac]">easy</span>{" "}
          steps
        </h2>
        <p className="text-[#718096] mt-10">
          Resume builder tools that assemble well-formatted resume. Through a
          resume builder, you can create a professional-looking resume in a few
          easy steps. This resume builder offer different template options, so
          you can select the template that best fits your needs and style.
        </p>
        <div>
          <div>
            <button type="button">1</button>
            <p >
              Select a template from our collection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstPage