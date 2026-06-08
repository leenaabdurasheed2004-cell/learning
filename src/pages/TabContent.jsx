import React from "react";
import Tabs from "../components/Tabs";
import Overview from "./Overview";
import Resources from "./Resources";
import Reviews from "./Reviews";

const TabContent = () => {
  const tabs = [
    {
      id: "overview",
      title: "Overview",
      content: <Overview />,
    },
    {
      id: "resources",
      title: "Resources",
      content: <Resources />,
    },
    {
      id: "reviews",
      title: "Reviews",
      content: <Reviews />,
    },
  ];

  return (
    <div className="w-full">
      <Tabs tabs={tabs} />
    </div>
  );
};

export default TabContent;
