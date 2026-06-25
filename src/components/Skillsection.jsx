import React from "react";
import { Element } from "react-scroll";
const Skillsection = () => {
  return (
    <div id="Skillsection">
      <h1 className="flex justify-center text-2xl mt-20 ">Skill Section</h1>

      <div className="box-border   p-4 border-4 border-transparent bg-blue-500 rounded-[100px] py-1.5 mx-13.5 mt-6.5">
        <div className="w-100 bg-gray-200 rounded-full h-.5 dark:bg-gray-700 m-15 ">
          <div
            className="bg-orange-200  rounded-full p-1"
            style={{ width: "90%" }}
          >
            <div className="text-blue-950"> React</div>
          </div>
        </div>

        <div className="w-100 bg-gray-200 rounded-full h-.5 dark:bg-gray-700 m-15 ">
          <div
            className="bg-green-200  rounded-full p-1"
            style={{ width: "90%" }}
          >
            <div className="text-green-950"> MongoDb</div>
          </div>
        </div>

         <div className="w-100 bg-gray-200 rounded-full h-.5 dark:bg-gray-700 m-15 ">
          <div
            className="bg-green-200  rounded-full p-1"
            style={{ width: "90%" }}
          >
            <div className="text-green-950 flex justify-center"> NodeJs</div>
          </div>
        </div>

        <div className="w-100 bg-gray-200 rounded-full h-.5 dark:bg-gray-700 m-15 ">
          <div
            className="bg-green-200  rounded-full p-1"
            style={{ width: "90%" }}
          >
            <div className="text-green-950 flex justify-center"> ExpressJs</div>
          </div>
        </div>

         <div className="w-100 bg-gray-200 rounded-full h-.5 dark:bg-gray-700 m-15 ">
          <div
            className="bg-green-200  rounded-full p-1"
            style={{ width: "90%" }}
          >
            <div className="text-green-950 flex justify-center"> Git/GitHub</div>
          </div>
        </div>



      </div>
    </div>
  );
};

export default Skillsection;
