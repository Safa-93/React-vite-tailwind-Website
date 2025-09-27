import { Navbar } from "../components/Navbar"
import { Hero } from "../components/Hero"
import { About } from "../components/About"
import { Services } from "../components/Services"
import { Gallery } from "../components/Gallery"
import { Contact } from "../components/Contact"
import { Footer } from "../components/Footer"
export const Home = () => {
    return (
        <div>
            <Navbar/>
            <main>
                <Hero/>
                <About/>
                <Services/>
                <Gallery/>
                <Contact/>
            </main>
            <Footer/>
        </div>
            
    )

}