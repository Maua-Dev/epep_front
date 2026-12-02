import fundo from "../assets/Team.png"
import ana from "../assets/Ana.png"
import carlos from "../assets/Carlos.png"
import juliana from "../assets/Juliana.png"
import ricardo from "../assets/Ricardo.png"
import { FiLinkedin } from "react-icons/fi"
import fernanda from "../assets/Fernanda.png"
import mariana from "../assets/Mariana.png"
import sofia from "../assets/Sofia.png"
import erick from "../assets/Erick.png"
import lucas from "../assets/Lucas.png"

const cores = ["#F4511E", "#9CCB22", "#064B8E", "#F6B312"]

const membros = [
  { nome: "Ana Silva", cargo: "Coordenação Geral", foto: ana, destaque: true },
  { nome: "Carlos Mendes", cargo: "Redação", foto: carlos },
  { nome: "Juliana Costa", cargo: "Coordenação de Eventos", foto: juliana },
  { nome: "Ricardo Alves", cargo: "Marketing", foto: ricardo },
  { nome: "Fernanda Lima", cargo: "Design Gráfico", foto: fernanda },
  { nome: "Mariana Rocha", cargo: "Desenvolvimento de Projetos", foto: mariana },
  { nome: "Sofia Martins", cargo: "Atendimento ao Cliente", foto: sofia },
  { nome: "Erick Santos", cargo: "Análise de Dados", foto: erick },
  { nome: "Lucas Pereira", cargo: "Recursos Humanos", foto: lucas },
]

export default function Team() {
  return (
    <main
      style={{ backgroundImage: `url(${fundo})` }}
      className="min-h-screen w-full bg-[length:110%_110%] bg-center flex flex-col px-10 py-8 gap-10"
    >
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <div className="bg-black h-0.5 w-8"></div>
          <p className="text-gray-500 text-xs tracking-widest">
            04 — MEMBROS
          </p>
        </div>

        <h1 className="text-black font-semibold text-7xl leading-none w-50">
          Nosso time
        </h1>
      </div>

<div
  className="flex gap-5 w-full overflow-x-auto pb-6 snap-x snap-mandatory
  [&::-webkit-scrollbar]:h-1
  [&::-webkit-scrollbar-track]:bg-transparent
  [&::-webkit-scrollbar-thumb]:bg-[#F4511E]
  [&::-webkit-scrollbar-thumb]:rounded-full"
>
  {membros.map((m, i) => (
    <div
      key={m.nome}
      className={`${m.destaque ? "bg-[#FFEDE6]" : "bg-white"} w-70 shrink-0 snap-start border border-gray-200`}
    >
      <div className="h-78 w-full relative overflow-hidden">
        <div
          className="absolute bottom-0 w-full h-[95%] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"
          style={{ backgroundColor: cores[i % cores.length] }}
        ></div>

        <img
          src={m.foto}
          alt={m.nome}
          className="absolute -bottom-5 left-0 w-full h-[115%] object-contain object-bottom"
        />
      </div>

      <div className="flex justify-between items-center px-4 py-2">
        <div>
          <h2 className="text-lg text-black">{m.nome}</h2>
          <p className="text-xs text-gray-500 mt-1">{m.cargo}</p>
        </div>
        <div className="border border-gray-300 rounded-full p-3">
          <FiLinkedin className="text-lg" />
        </div>
      </div>
    </div>
  ))}
</div>
    </main>
  )
}