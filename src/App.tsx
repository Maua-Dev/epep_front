import './App.css'
import Navbar from './componets/navbar.tsx'
import Tell_Us from './pages/faleconosco.tsx'
import Objectives from './pages/objectives.tsx'
import MainPage from './pages/paginaprincipal.tsx'
import Iniciativas from './pages/iniciativas.tsx'
import Nossas_Areas from './pages/areas.tsx'
import About from './pages/About.tsx'
import Team from './pages/Team.tsx'
import Noticias_Amarela from './pages/newsyellow.tsx'

export default function App() {
  return (
    
<main>

     <Navbar></Navbar>
     <MainPage></MainPage>
     <About></About>
     <Objectives></Objectives>
     <Nossas_Areas></Nossas_Areas>
     <Team></Team>
     <Iniciativas></Iniciativas>
     <Tell_Us></Tell_Us>
     <Noticias_Amarela></Noticias_Amarela>

    </main>
    
    
  )
}


