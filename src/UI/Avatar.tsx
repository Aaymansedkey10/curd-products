import { memo } from "react";

interface IAvatarProps{
    url: string;
    width: string;
    height: string;
}
const Avatar = ({ url, width, height }: IAvatarProps) => {

  return (
      <img
          alt="profile-photo"
          src={url}
          className={`w-${width} h-${height} rounded-full object-cover cursor-pointer border p-1 border-blue-secondary`}
      />
  )
}

export default memo(Avatar);