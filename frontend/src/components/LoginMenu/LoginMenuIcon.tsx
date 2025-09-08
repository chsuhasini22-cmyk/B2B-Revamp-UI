import Image from "next/image";

export default function LoginMenuIcon() {
  return (
    <div className="flex items-center justify-center mb-6 gap-3">
      <Image src="/Live150.png" alt="Live150 Logo" width={60} height={60} />
      <span
        className="text-2xl font-semibold"
        style={{ color: "#23235F", lineHeight: 1 }}
      >
        Live150
      </span>
    </div>
  );
}
