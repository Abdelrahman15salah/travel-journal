import pointerimg from "../assets/marker.png"

export default function Travel({ item }) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img src={item.img.src} alt={item.img.alt} className="main-image" />
            </div>
            <div className="info-container">
                <div className="location-row">
                    <img src={pointerimg} alt="location marker" className="marker"/>
                    <span className="country">{item.country}</span>
                    <a href={item.googleMapsLink} target="_blank" rel="noreferrer">View on Google Maps</a>
                </div>
                <h2 className="entry-title">{item.title}</h2>
                <p className="trip-dates">{item.dates}</p>
                <p className="entry-text">{item.text}</p>
            </div>
        </article>
    );
}