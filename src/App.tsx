import {Route, Routes} from 'react-router-dom';
import './styles/App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Projects from './components/Projects';
import ProjectDetail from './pages/ProjectDetails';
import Description from "./components/Description.tsx";

function App() {

    return (
        <div className="min-h-screen w-full flex flex-col">
            <Header/>
            <main className="flex-grow container mx-auto">
                <Routes>
                    <Route path="/" element={<><Description/><Projects/></>}/>
                    <Route path="/projects/:id" element={<ProjectDetail/>}/>
                </Routes>
            </main>
            <Footer/>
        </div>
    );
}

export default App;
