import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-dvh flex items-center justify-center bg-black">
      <Image src="/og-image.png" alt="LOOK logo" width={1280} height={600} />
    </div>
  );
}
