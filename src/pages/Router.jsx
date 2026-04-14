import { HashRouter, Routes, Route } from 'react-router';
import Layout from "./Layout";
import About from "./About";
import Catalogo from "./Catalogo";
import Detail from "./Detail";

const RouterDefinition = () => {
    return (
        <HashRouter>
            <Routes>
                <Route element={<Layout/>}>
                    <Route index element={<Catalogo/>} />
                    <Route path="/about" element={<About/>} />
                    <Route path="/pokemon/:id" element={<Detail />} />
                </Route>
            </Routes>
        </HashRouter>
    );
}

export default RouterDefinition;