export default function Thumbnail({ image, index, setCurrentIndex }) {

function handleClick() {
    setCurrentIndex(index)
}

function handleKeyDown(e) {
    if (e.key === "Enter") {
        setCurrentIndex(index)
    }
}

return (
    <img
    src={image.url}
    alt={image.title}
    className="thumbnail"
    onClick={handleClick}
    onKeyDown={handleKeyDown}
    tabIndex="0"
    />

  )

}
