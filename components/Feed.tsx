import Post from "./Post"

const Feed = () => {
  return (
    <>
      <section className="bg-white p-4 rounded-xl flex flex-col gap-6 shadow-md">
        <Post />
        <Post />
        <Post />
      </section>
    </>
  )
}

export default Feed