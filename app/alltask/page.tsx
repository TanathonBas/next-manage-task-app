"use client";

import Image from "next/image";
import Logo from "./../../assets/logo.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

type Task = {
    id: string;
    title: string;
    detail: string;
    is_completed: boolean;
    image_url: string;
    created_at: string;
    update_at: string;

}

export default function HomePage() {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        async function fetchTasks() {
            const { data, error } = await supabase
                .from("task_tb")
                .select("id, title, detail, is_completed, image_url, created_at, update_at")
                .order("created_at", { ascending: false });

            if (error) {
                alert('พบข้อผิดพลาด')
                console.log(error.message);
                return;
            }

            if (data) {
                setTasks(data as Task[]);
            }
        }
        fetchTasks();
    }, [])

    async function handleDeleteTaskClick(id: string, image_url: string) {
        if (confirm("คุณต้องการลบงานนี้หรือไม่?")) {
            if (image_url != "") {
                const image_name = image_url.split("/").pop() as string;

                const { data, error } = await supabase.storage
                    .from("task_bk")
                    .remove([image_name]);

                if (error) {
                    alert('พบข้อผิดพลาด')
                    console.log(error.message);
                    return;
                }
            }
            const { data, error } = await supabase
                .from("task_tb")
                .delete()
                .eq("id", id);

            if (error) {
                alert('พบข้อผิดพลาด')
                console.log(error.message);
                return;
            }

            setTasks(tasks.filter((task) => task.id !== id));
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
            <div className="flex justify-end">
                <Link href="/addtask" className="mt-10 bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-3 w-max rounded ">
                    เพิ่มงาน
                </Link>
            </div>
            <div>
                <table className="min-w-full border border-black text-sm">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="border border-black">รูป</th>
                            <th className="border border-black">งานที่ต้องทำ</th>
                            <th className="border border-black">รายละเอียด</th>
                            <th className="border border-black">สถานะ</th>
                            <th className="border border-black">วันที่เพิ่ม</th>
                            <th className="border border-black">วันที่แก้</th>
                            <th className="border border-black">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/*วนloop */}
                        {tasks.map((task) => (
                            <tr key={task.id}>
                                <td className="border border-black p-2">
                                    {task.image_url
                                        ? <Image src={task.image_url} alt="logo" height={50} width={50} />
                                        : '-'}
                                </td>
                                <td className="border border-black p-2">{task.title}</td>
                                <td className="border border-black p-2">{task.detail}</td>
                                <td className="border border-black p-2">{task.is_completed ? <span className="text-green-500 "> เสร็จสิ้น</span> : <span className="text-red-500">ไม่เสร็จสิ้น</span>}</td>
                                <td className="border border-black p-2">{new Date(task.created_at).toLocaleString()}</td>
                                <td className="border border-black p-2">{new Date(task.update_at).toLocaleString()}</td>
                                <td className="border border-black p-2">
                                    <Link href={`/edittask/${task.id}`} className="mr-2 text-green-500">แก้ไข</Link>
                                    <button onClick={() => handleDeleteTaskClick(task.id, task.image_url)} className="text-red-500 cursor-pointer">ลบ</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-center mt-10">
                <Link href="/" className="text-blue-500 font-bold">กลับไปหน้าแรก</Link>
            </div>
        </div>
    );
}