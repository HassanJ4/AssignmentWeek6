import Thumbnail from "./Thumbnail.jsx";

export default function Gallery({ images, setCurrentIndex }) {

return (

    <div id="thumbnail-bar">

      {images.map((image, index) => (

        <Thumbnail
          key={image.id}
          image={image}
          index={index}
          setCurrentIndex={setCurrentIndex}
        />

      ))}

    </div>

  )

}
