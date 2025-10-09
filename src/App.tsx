import { JSX } from "react";
import Header from "./components/sections/Header/Header";
import Footer from "./components/sections/Footer/Footer";
import Main from "./components/sections/Main/Main";


export default function App(): JSX.Element {
    return <>
        <Header />
        <Main />
        <Footer />
    </>;
}
