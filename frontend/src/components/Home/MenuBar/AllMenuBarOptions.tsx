interface MenuBarOptionsProps {
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const tabs = ["Client Engagement", "Business Assessment", "My Growth"];

const AllMenuBarOptions = ({
  activeTab,
  setActiveTab,
}: MenuBarOptionsProps) => {
  return (
    <div className="flex justify-evenly">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`relative py-2 text-md font-sm transition-colors cursor-pointer ${
            activeTab === tab
              ? "text-orange-500"
              : "text-gray-700 hover:text-orange-500"
          } w-full text-center`}
        >
          {tab}
          {activeTab === tab && (
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-orange-500" />
          )}
        </button>
      ))}
    </div>
  );
};

export default AllMenuBarOptions;
