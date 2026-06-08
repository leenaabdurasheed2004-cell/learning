import React from "react";

const CategoryCard = ({
  icon,
  gradientFrom,
  gradientVia,
  gradientTo,
  title,
  description,
}) => {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center gap-6 rounded-2xl bg-gradient-to-tr 
      ${gradientFrom} ${gradientVia} ${gradientTo} 
      px-8 py-10 shadow-md hover:shadow-2xl hover:scale-105 transition-all ease-in-out duration-300 cursor-pointer`}
    >
      {/* Icon Box */}
      <div
        className="w-20 h-20 flex items-center justify-center rounded-2xl 
        bg-gradient-to-tr from-indigo-500 via-sky-500 to-purple-700 shadow-lg"
      >
        <span className="text-4xl text-white">{icon}</span>
      </div>

      {/* Text Content */}
      <div className="space-y-3 w-full text-center">
        <h3 className="text-xl font-semibold text-neutral-800 tracking-wide">
          {title}
        </h3>
        <p className="text-sm text-neutral-600 leading-relaxed px-2 line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;
   