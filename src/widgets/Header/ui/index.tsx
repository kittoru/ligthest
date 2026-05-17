import { Logo } from '@/src/shared/ui/Logo'
import { UserAvatar } from '@/shared/ui/UserAvatar'

export const Header = () => {
  return (
    <div className="flex justify-between items-center">
      <Logo />
      <UserAvatar />
    </div>
  )
}
