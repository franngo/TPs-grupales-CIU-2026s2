import './Component.css'

type Props = {
  type?: 'button' | 'submit' | 'reset'
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  width?: number
  height?: number
  color?: string
}

const Component = ({
  type,
  children,
  onClick,
  disabled,
  width,
  height,
  color,
}: Props) => {
  return (
    <button
      className="styled-button"
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: width ? `${width}px` : '80px',
        height: height ? `${height}px` : '34px',
        color: color || undefined,
      }}
    >
      {children}
    </button>
  )
}

export default Component