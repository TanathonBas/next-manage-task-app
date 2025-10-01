import Image from "next/image";
import Logo from "./../assets/logo.png";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <div className="flex flex-col items-center mt-20 ">
        <Image
          src={Logo}
          alt="logo"
          height={100}
          width={100}
        />
        <h1 className="text-2xl font-bold mt-10">
          Manage Task App
        </h1>
        <h1 className="text-2xl ">
          บันทึกงานที่ต้องทำ
        </h1>
        <Link href="/alltask" className="mt-10 bg-blue-500 hover:bg-blue-700 text-white font-bold px-40 py-2 rounded">
          เข้าใช้งาน
        </Link>
      </div>
    </>
  );
}