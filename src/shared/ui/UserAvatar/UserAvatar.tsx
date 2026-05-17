import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { FC } from 'react'

type UserAvatarProps = {
  name?: string
  src?: string | Blob
}

export const UserAvatar: FC<UserAvatarProps> = ({ src, name = 'user' }) => {
  return (
    <Avatar>
      <AvatarImage src={src} />
      <AvatarFallback>{name}</AvatarFallback>
    </Avatar>
  )
}
