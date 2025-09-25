import Image from "next/image";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/client";

const ProfileCard = async () => {
  const { userId } = await auth();

  if (!userId) return null;

  const user = await prisma.user.findFirst({
    where: {
      id: userId,
    },
    include: {
      _count: {
        select: {
          followers: true
        }
      }
    }
  });

  if (!user) return null;

  const { name, surname, username, avatarUrl, coverUrl, _count } = user;

  console.log(avatarUrl, coverUrl)

  return (
    <>
      <div className="content-container items-center">
        <div className="w-full h-18 relative flex items-end justify-center">
          <Image
            src={avatarUrl || "/default-avatar.png"}
            alt="profile banner"
            className="object-cover rounded-xl"
            fill={true}
          />
          <Image
            src={coverUrl || "/profile_cover.png"}
            alt="profile picture"
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover z-10 translate-y-6 ring-1 ring-white"
          />
        </div>
        <div className="flex flex-col gap-1 items-center">
          <h2 className="font-medium text-black text-base mt-4">
            {(name && surname) ? `${name} ${surname}` : username}
          </h2>
          <p className="text-gray-400 text-sm font-normal">{_count.followers} followers</p>

        </div>
      </div>
    </>
  );
};

export default ProfileCard;


{/* <form action={navigateToProfile}>
          <Button
            variant={'secondary'}
            className='bg-blue-500 font-normal text-sm'
            type='submit'
          >
            My Profile
          </Button>
        </form> */}