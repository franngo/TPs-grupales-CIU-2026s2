type Props = {
  type?: 'button' | 'submit' | 'reset'
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  width?: number
}

const BlueButton = ({
  type,
  children,
  onClick,
  disabled,
  width,
}: Props) => {
  return (
    <button
      className="styled-button"
      onClick={onClick}
      type={type}
      disabled={disabled}
      style={{ width: width ? `${width}px` : '80px' }}
    >
      {children}
    </button>
  )
}

export default BlueButton