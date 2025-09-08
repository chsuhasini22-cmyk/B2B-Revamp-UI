export default function TopBarLeft({
  searchBarWidth,
}: {
  searchBarWidth: string;
}) {
  return (
    <div className="flex items-center pt-2 ml-4">
      <div
        className={`flex items-center bg-[#F7F7F7] rounded-lg px-5 py-0.5 border border-[#EFEFEF] ${searchBarWidth} max-w-full md:max-w-3xl transition-all duration-300`}
      >
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="#BDBDBD"
          strokeWidth="2"
          viewBox="0 0 24 24"
          className="mr-2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-3.5-3.5" />
        </svg>
        <input
          type="text"
          placeholder="Search for clients, insights, etc"
          className="bg-transparent outline-none w-full text-base text-[#23235F] placeholder-[#BDBDBD]"
          style={{ height: 32 }}
        />
      </div>
    </div>
  );
}
