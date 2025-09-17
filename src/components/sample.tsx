import React, { useState } from "react";

const CourseTitleInput = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [isTouched, setIsTouched] = useState(false);

  const handleBlur = () => {
    setIsTouched(true);
  };

  const isCourseTitleValid = courseTitle.trim() !== "";

  return (
    <div className="h-[108px] flex-col justify-center items-center gap-2 inline-flex">
      <div className="self-stretch h-8 flex-col justify-center items-start gap-2 flex">
        <div className="w-[1128px] h-8 text-white text-base font-normal font-['Graphik'] leading-tight tracking-tight">
          Enter Course Title*
        </div>
      </div>

      <div className="self-stretch h-[68px] flex-col justify-start items-start gap-1 flex">
        <div
          className={`self-stretch h-12 pl-4 py-2 bg-black border-4 ${
            isTouched && !isCourseTitleValid
              ? "border-[#eb5757]"
              : "border-gray-500"
          } justify-start items-center inline-flex`}
        >
          <input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            onBlur={handleBlur}
            className="w-full bg-transparent outline-none text-white text-base font-normal font-['Graphik'] leading-tight"
            placeholder="Enter Course Title"
          />
        </div>

        {isTouched && !isCourseTitleValid && (
          <div className="self-stretch h-4 justify-center items-center inline-flex">
            <div className="grow shrink basis-0 self-stretch text-[#eb5757] text-sm font-normal font-['Graphik'] leading-[22.96px] tracking-wide">
              Required field
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseTitleInput;
