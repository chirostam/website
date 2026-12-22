import Image from 'next/image'

export const Logo = () => (
  <div className="logo">
    <Image
      src="/logo.png"
      alt="Chiro Stam Logo"
      width={200}
      height={60}
      loading="eager"
      style={{ width: '100%', maxWidth: 200, height: 'auto' }}
    />
  </div>
)
