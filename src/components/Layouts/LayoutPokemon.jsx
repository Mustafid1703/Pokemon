import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const LayoutsPokemon = (Props) => {
    return (
        <>
            <Navbar />
                {Props.children}
            <Footer />
        </>
    );
};

export default LayoutsPokemon;
