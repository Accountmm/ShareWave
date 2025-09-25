import Image from "next/image"

const Stories = () => {
  return (
    <>
      <section className="bg-white p-4 rounded-lg shadow-md overflow-x-scroll scroll-hide ">
        <div className="flex gap-8 w-max">
          <div className="flex flex-col gap-2 items-center">
            <Image
              src={'https://images.unsplash.com/photo-1743875929006-803ea54cafc1?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              alt="story image"
              width={80}
              height={80}
              className="w-20 h-20 rounded-full ring-1 ring-blue-500 cursor-pointer object-cover"
            />
            <span className="font-medium text-sm text-blue-600">Add story</span>
          </div>
        </div>
      </section>
    </>
  )
}

export default Stories