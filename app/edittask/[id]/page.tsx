"use client";

import Image from "next/image";
import Logo from "./../../../assets/logo.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import { useRouter, useParams } from "next/navigation";

export default function Page() {
    const router = useRouter();
    const id = useParams().id

    const [title, setTitle] = useState<string>("");
    const [detail, setDetail] = useState<string>("");
    const [is_completed, setIs_Completed] = useState<boolean>(false);
    const [image_file, setImageFile] = useState<File | null>(null);
    const [preview_file, setPreviewFile] = useState<string | null>(null);
    const [old_image_file, setOldImageFile] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            const { data, error } = await supabase
                .from("task_tb")
                .select("*")
                .eq("id", id)
                .single()

            if (error) {
                alert('พบข้อผิดพลาด')
                console.log(error.message);
                return;
            }

            setTitle(data.title)
            setDetail(data.detail)
            setIs_Completed(data.is_completed)
            setPreviewFile(data.image_url)
            setOldImageFile(data.image_url)
        }

        fetchData()
    }, [])

    function handleSelectImagePreview(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] || null;

        setImageFile(file);

        if (file) {
            setPreviewFile(URL.createObjectURL(file as Blob));
        }
    }

    async function handleUploadAndUpdate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        let image_url = preview_file || "";

        if (image_file) {
            if (old_image_file != "") {
                const image_name = old_image_file!.split("/").pop() as string;

                const { data, error } = await supabase.storage
                    .from("task_bk")
                    .remove([image_name]);

                if (error) {
                    alert('พบข้อผิดพลาด')
                    console.log(error.message);
                    return;
                }
            }

            const new_image_file_name = `${Date.now()}_${image_file.name}`;

            const { data, error } = await supabase.storage
                .from("task_bk")
                .upload(new_image_file_name, image_file);

            if (error) {
                alert('พบปัญหาในการอัพโหลดรูปภาพ ลองอีกครั้ง');
                console.log(error.message);
                return;
            } else {
                const { data } = await supabase.storage
                    .from("task_bk")
                    .getPublicUrl(new_image_file_name);

                image_url = data.publicUrl;
            }
        }

        const { data, error } = await supabase
            .from("task_tb")
            .update({
                title: title,
                detail: detail,
                is_completed: is_completed,
                image_url: image_url,
                update_at: new Date().toISOString()
            })
            .eq("id", id)

        if (error) {
            alert('พบปัญหาในการบันทึกงาน ลองอีกครั้ง');
            console.log(error.message);
            return;
        } else {
            alert("บันทึกแก้ไขงานสําเร็จ");
            setTitle("");
            setDetail("");
            setIs_Completed(false);
            setImageFile(null);
            setPreviewFile(null);
            image_url = "";
            router.push("/alltask");
        }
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
                    แก้ไขงานเก่า
                </h1>
                <form onSubmit={handleUploadAndUpdate}>
                    <div className="flex flex-col mt-5">
                        <label className="text-lg font-bold">งานที่ทำ</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="border border-gray-400 rounded-lg p-2" />
                    </div>

                    <div className="flex flex-col mt-5">
                        <label className="text-lg font-bold">รายละเอียดงาน</label>
                        <textarea value={detail} onChange={(e) => setDetail(e.target.value)} className="border border-gray-400 rounded-lg p-2"></textarea>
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
                        <select className="border border-gray-300 rounded-lg p-2"
                            value={is_completed ? "1" : "0"}
                            onChange={(e) => setIs_Completed(e.target.value === "1")}>
                            <option value="0">ยังไม่เสร็จ</option>
                            <option value="1">เสร็จสิ้น</option>
                        </select>
                    </div>

                    <div className="flex flex-col mt-5">
                        <button type="submit" className="bg-green-500 rounded-lg p-2 text-white">บันทึกแก้ไขงาน</button>
                    </div>
                </form>

                <div className="flex justify-center mt-10">
                    <Link href="/alltask" className="text-blue-500 font-bold">กลับไปแสดงงานทั้งหมด</Link>
                </div>
            </div>
        </div>
    );
}