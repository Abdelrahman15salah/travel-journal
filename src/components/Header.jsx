import globalImg from "../assets/vecteezy_globe-gradient-icon_21048701.png" ;

export default function Header() {
    return (
        <header>
            <img src={globalImg} alt="globe icon" />
            <h1>My Travel Journal</h1>
        </header>
    );
}