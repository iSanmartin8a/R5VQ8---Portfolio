import './Title.scss'

function Title({ icon, title }: { icon: string, title: string }) {

  // images
  const images = import.meta.glob('/src/assets/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  return (
    <>
      <div className="title">
        <img
          src={images[`/src/assets/${icon}`] ?? ''}
          alt={title}
          className="title_icon"
        />
        {title}
      </div>
    </>
  )
}

export default Title
