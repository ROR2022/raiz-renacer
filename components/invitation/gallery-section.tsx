import Image from "next/image"

export function GallerySection({ images }: { images: Array<{ src: string; alt: string; caption: string }> }) {
  return (
    <section className="gallery-section section-pad" id="espacio">
      <div className="section-kicker"><span>07</span><span>EL ESPACIO</span></div>
      <div className="gallery-heading">
        <div><span className="eyebrow">TEPOZTLÁN, MORELOS</span><h2>Un lugar para volver al <em>origen.</em></h2></div>
        <p>La atmósfera también forma parte del ritual: naturaleza, contemplación y mesa compartida.</p>
      </div>
      <div className="gallery-grid">
        {images.map(image => (
          <figure key={image.src}>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 100vw, 50vw" />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
