import React from "react";

export default function Tailwind() {
    // CSS responsive :- sm, md, lg, xl, 2xl
    return (
        <div className="flex justify-between items-center  grid-cols-3  ">
            <h1 className="text-[190px] sm:text-xl  md:text-[5px] lg:text-red-800 shadow-2xl shadow-blue-700  text-[black] bg-[#34de34] font-extralight m-11 p-10 rounded-2xl border-orange-600 border-4">
                HTML
            </h1>

            <p className="text-green-800 text-xl font-semibold hover:bg-red-100 hover:text-fuchsia-700 hover:text-9xl">
                HTML is one of the languages.
            </p>
        </div>
    );
}
