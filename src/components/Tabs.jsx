import React from "react";

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0].id);

  return (
    <div className="w-full">
      {/* Tab headers */}
      <div className="flex flex-wrap border-b border-neutral-200 bg-neutral-100 rounded-t-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-base font-semibold border-b-2 cursor-pointer focus:outline-none transition-all duration-200 
              ${
                activeTab === tab.id
                  ? "border-sky-500 text-sky-500 bg-sky-500/10 rounded-t-lg"
                  : "text-neutral-600 border-transparent hover:text-neutral-900"
              }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {tabs.map((tab) => (
          <div key={tab.id} className={`${activeTab === tab.id ? "block" : "hidden"}`}>
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
