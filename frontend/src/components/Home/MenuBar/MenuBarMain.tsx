import AllMenuBarOptions from "./AllMenuBarOptions";

interface MenuBarMainProps {
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

export default function MenuBarMain({
  activeTab,
  setActiveTab,
}: MenuBarMainProps) {
  return (
    <div className="w-full bg-white mt-5">
      <div className="border-b border-orange-100">
        <AllMenuBarOptions activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <div className="mt-1" />
    </div>
  );
}
