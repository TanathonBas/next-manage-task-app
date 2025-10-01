"use client";

import Image from "next/image";
import Logo from "./../../assets/logo.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Page() {
    const [title, setTitle] = useState<string>("");
    const [detail, setDetail] = useState<string>("");
    const [is_completed, setIs_Completed] = useState<boolean>(false);
    const [image_file, setImageFile] = useState<File | null>(null);
    const [preview_file, setPreviewFile] = useState<string | null>(null);

    function handleSelectImagePreview(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] || null;

        setImageFile(file);

        if (file) {
            setPreviewFile(URL.createObjectURL(file as Blob));
        }
    }

    async function handleUploadAndSave(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        alert('อัปโหลดเรียบร้อยแล้ว');
    }


    return (
        <div className="flex flex-col w-3/4 mx-auto">
            <div className="flex flex-col items-center mt-20 ">
                <Image
                    src={Logo}
                    alt="logo"
                    height={150}
                    width={150}
                />
                <h1 className="text-2xl font-bold mt-10">
                    Manage Task App
                </h1>
            </div>
            <div className="flex flex-col border border-gray-400 p-5 rounded-xl mt-5">
                <h1 className="text-center text-xl font-bold">
                    เพิ่มงานใหม่
                </h1>
                <form onSubmit={handleUploadAndSave}>
                    <div className="flex flex-col mt-5">
                        <label className="text-lg font-bold">งานที่ทำ</label>
                        <input type="text" className="border border-gray-400 rounded-lg p-2" />
                    </div>

                    <div className="flex flex-col mt-5">
                        <label className="text-lg font-bold">รายละเอียดงาน</label>
                        <textarea className="border border-gray-400 rounded-lg p-2"></textarea>
                    </div>

                    <div className="flex flex-col mt-5">
                        <label className="text-lg font-bold">อัปโหลดรูป</label>
                        <input id="fileInput" type="file" className="hidden" accept="image/*" onChange={handleSelectImagePreview} />
                        <label htmlFor="fileInput" className="bg-blue-500 text-white font-bold p-2 rounded cursor-pointer w-20 text-center">เลือกรูป</label>
                        {preview_file && (
                            <div className="mt-3">
                                <Image src={preview_file} width={100} height={100} alt="preview" />
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col mt-5">
                        <label className="text-lg font-bold">สถานะงาน</label>
                        <select className="border border-gray-300 rounded-lg p-2">
                            <option value="0">ยังไม่เสร็จ</option>
                            <option value="1">เสร็จสิ้น</option>
                        </select>
                    </div>

                    <div className="flex flex-col mt-5">
                        <button type="submit" className="bg-green-500 rounded-lg p-2 text-white">บันทึกเพิ่มงาน</button>
                    </div>
                </form>

                <div className="flex justify-center mt-10">
                    <Link href="/alltask" className="text-blue-500 font-bold">กลับไปแสดงงานทั้งหมด</Link>
                </div>
            </div>
        </div>
    );
}