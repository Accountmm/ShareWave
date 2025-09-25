import { FC } from 'react'
import { Button } from './ui/button'

interface ActionButtonProps {
  text: string
  icon: React.ReactNode
  onClick?: () => void
}

const ActionButton: FC<ActionButtonProps> = ({ icon, text, onClick }) => {
  return (
    <>
      <Button
        variant={"ghost"}
        className="flex items-center gap-2 cursor-pointer text-gray-400 hover:text-gray-600 transition-all duration-150"
      >
        {icon}
        <span className="font-medium text-xs hidden sm:inline">{text}</span>
      </Button>
    </>
  )
}

export default ActionButton