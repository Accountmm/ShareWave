import Image from "next/image"
import { Textarea } from "./ui/textarea"
import { ArrowsUpFromLine, CalendarDays, Smile, SquarePlay } from "lucide-react"
import { Image as ImageIcon } from 'lucide-react';
import { Button } from "./ui/button";
import ActionButton from "./ActionButton";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/client";


// Server Action must be top-level and async
export async function handleSubmit(formData: FormData) {
  "use server"
  const { userId } = await auth();
  const content = formData.get('content') as string;
  if (!content || content.trim().length <= 0) return;
  try {
    await prisma.post.create({
      data: {
        content,
        userId: userId as string,
      }
    });
    console.log("Success")
  } catch (error) {
    console.error("Error submitting post", error);
  } finally {
    console.log("Post submited")
  }
}

const AddPost = () => {
  return (
    <>
      <section className="bg-white px-4 rounded-xl flex gap-4 items-center ">
        <div className="flex items-center justify-center ">
          <Image
            src={'https://images.unsplash.com/photo-1741850820591-f6954a90c7ba?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
            alt="story image"
            width={48}
            height={48}
            className="w-12 h-12 rounded-full ring-1 ring-blue-500 cursor-pointer object-cover block"
          />
        </div>
        <div className="flex-1 ">
          {/* Textarea */}
          <form className="flex gap-3 pt-3" action={handleSubmit}>
            <Textarea
              id="post"
              placeholder="What's on your mind?"
              className="rounded-lg bg-slate-100 border-none text-slate-500 shadow-none ring-0"
              name="content"
            />
            <div className="flex flex-col gap-2 items-start justify-between">
              <Button
                className=" text-gray-400 hover:text-gray-500 transition-all duration-100 w-[25px] h-[25px]"
                type="submit"
                variant={"ghost"}
              >
                <Smile />
              </Button>
              <Button
                type={'submit'}
                variant={"ghost"}
                className="text-blue-400 hover:text-blue-500 transition-all duration-100 py-0 px-2"
              >
                Post
              </Button>
            </div>
          </form>

          <div className="flex items-center justify-around mt-4 mb-2 ">
            {/* Post options */}
            <div className="flex items-center gap-1  ">
              <ActionButton text={"Photo"} icon={<ImageIcon />} />
              <ActionButton text={"Video"} icon={<SquarePlay />} />
              <ActionButton text={"Post"} icon={<ArrowsUpFromLine />} />
              <ActionButton text={"Event"} icon={<CalendarDays />} />
            </div>
          </div>
        </div>
      </section >
    </>
  )
}

export default AddPost