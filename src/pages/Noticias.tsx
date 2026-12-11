import fundo from "../assets/FundoNoticias.png"
import fundo2 from "../assets/FundoNoticias.png"
import noticia1 from "../assets/noticia1.png"
import noticia2 from "../assets/noticia2.png"
import noticia3 from "../assets/noticia3.png"
import noticia4 from "../assets/noticia4.png"
import noticia5 from "../assets/noticia5.png"
import noticia6 from "../assets/noticia6.png"
import { FiCalendar, FiClock, FiArrowUpRight } from "react-icons/fi"

export default function Noticias() {
  return (
    <main className="min-h-screen w-full flex flex-col">

      <div
        style={{ backgroundImage: `url(${fundo})` }}
        className="w-full bg-cover bg-center px-12 py-8"
      >
        <div className="flex flex-col gap-3">
          <div className="flex gap-4 items-center">
            <div className="bg-black h-0.5 w-8"></div>
            <p className="text-gray-500 text-xs tracking-widest">
              05 — CONTEÚDO
            </p>
          </div>

          <h1 className="text-black font-semibold text-7xl">
            Notícias
          </h1>
        </div>

        <div className="flex justify-center gap-12 mt-14">

          <div className="flex flex-col gap-20">

            <div className="bg-white w-75 h-88 p-6 flex flex-col justify-between border-b-3 border-gray-300">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="bg-[#094782] text-white text-xs px-3 py-1 w-26">
                    ARTIGO
                  </p>
                  <div className="flex gap-2 text-gray-400 text-[10px] items-center">
                    <FiCalendar />
                    <p>15 Mai 2026</p>
                    <FiClock />
                    <p>12 min</p>
                  </div>
                </div>

                <img
                  src={noticia1}
                  className="w-full h-25 object-cover"
                  alt="Manifestação popular"
                />

                <h2 className="text-xl mt-3 font-light">
                  O Futuro da Democracia Participativa no Brasil
                </h2>
              </div>

              <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Por</p>
                  <p className="text-xs font-semibold mt-1">Ana Silva</p>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500">
                  <p>Ler completo</p>
                  <FiArrowUpRight />
                </div>
              </div>
            </div>

            <div className="bg-white w-75 h-88 p-6 flex flex-col justify-between border-b-3 border-gray-300">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="bg-[#9CCB22] text-white text-xs px-3 py-1 w-26">
                    CRÍTICA
                  </p>
                  <div className="flex gap-2 text-gray-400 text-[10px] items-center">
                    <FiCalendar />
                    <p>15 Mai 2026</p>
                    <FiClock />
                    <p>12 min</p>
                  </div>
                </div>

                <img
                  src={noticia3}
                  className="w-full h-25 object-cover"
                  alt="Cena de Marty Supreme"
                />

                <h2 className="text-xl mt-3 font-light">
                  Resenha Crítica: Marty Supreme
                </h2>
              </div>

              <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Por</p>
                  <p className="text-xs font-semibold mt-1">Bernardo Soares</p>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500">
                  <p>Ler completo</p>
                  <FiArrowUpRight />
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col gap-20 mt-36">

            <div className="bg-white w-75 h-88 p-6 flex flex-col justify-between border-b-3 border-gray-300">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="bg-[#F4511E] text-white text-xs px-3 py-1 w-26">
                    PALESTRA
                  </p>
                  <div className="flex gap-2 text-gray-400 text-[10px] items-center">
                    <FiCalendar />
                    <p>15 Mai 2026</p>
                    <FiClock />
                    <p>12 min</p>
                  </div>
                </div>

                <img
                  src={noticia2}
                  className="w-full h-25 object-cover"
                  alt="Plenário"
                />

                <h2 className="text-xl mt-3 font-light">
                  Políticas Afirmativas no Âmbito Municipal: Desafios para a Desigualdades Históricas
                </h2>
              </div>

              <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Por</p>
                  <p className="text-xs font-semibold mt-1">Carlos Mendes</p>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500">
                  <p>Ler completo</p>
                  <FiArrowUpRight />
                </div>
              </div>
            </div>

            <div className="bg-white w-75 h-88 p-6 flex flex-col justify-between border-b-3 border-gray-300">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="bg-[#094782] text-white text-xs px-3 py-1 w-26">
                    ARTIGO
                  </p>
                  <div className="flex gap-2 text-gray-400 text-[10px] items-center">
                    <FiCalendar />
                    <p>15 Mai 2026</p>
                    <FiClock />
                    <p>12 min</p>
                  </div>
                </div>

                <img
                  src={noticia4}
                  className="w-full h-25 object-cover"
                  alt="Movimentos sociais"
                />

                <h2 className="text-xl mt-3 font-light">
                  Movimentos Sociais e Representação no Século XXI
                </h2>
              </div>

              <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Por</p>
                  <p className="text-xs font-semibold mt-1">Ana Silva</p>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500">
                  <p>Ler completo</p>
                  <FiArrowUpRight />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${fundo})` }}
        className="w-full bg-cover bg-center px-12 py-12"
      >
        <div className="flex justify-center gap-12">

          <div className="flex flex-col">

            <div className="bg-white w-75 h-88 p-6 flex flex-col justify-between border-b-3 border-gray-300">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="bg-[#F4511E] text-white text-xs px-3 py-1 w-26">
                    PALESTRA
                  </p>
                  <div className="flex gap-2 text-gray-400 text-[10px] items-center">
                    <FiCalendar />
                    <p>15 Mai 2026</p>
                    <FiClock />
                    <p>12 min</p>
                  </div>
                </div>

                <img
                  src={noticia5}
                  className="w-full h-25 object-cover"
                  alt="Ambiente empresarial"
                />

                <h2 className="text-xl mt-3 font-light">
                  A Relação Política-Empresa: Governança, Estabilidade e Desenvolvimento
                </h2>
              </div>

              <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Por</p>
                  <p className="text-xs font-semibold mt-1">Carlos Mendes</p>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500">
                  <p>Ler completo</p>
                  <FiArrowUpRight />
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col mt-36">

            <div className="bg-white w-75 h-88 p-6 flex flex-col justify-between border-b-3 border-gray-300">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="bg-[#9CCB22] text-white text-xs px-3 py-1 w-26">
                    CRÍTICA
                  </p>
                  <div className="flex gap-2 text-gray-400 text-[10px] items-center">
                    <FiCalendar />
                    <p>15 Mai 2026</p>
                    <FiClock />
                    <p>12 min</p>
                  </div>
                </div>

                <img
                  src={noticia6}
                  className="w-full h-25 object-cover"
                  alt="Cena de Uma Batalha Após a Outra"
                />

                <h2 className="text-xl mt-3 font-light">
                  Resenha Crítica: Uma Batalha Após a Outra
                </h2>
              </div>

              <div className="flex justify-between items-end border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Por</p>
                  <p className="text-xs font-semibold mt-1">Bernardo Soares</p>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500">
                  <p>Ler completo</p>
                  <FiArrowUpRight />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${fundo2})` }}
        className="w-full bg-cover bg-center px-12 py-24"
      >
        <div className="flex flex-col items-center gap-4">

          <p className="text-sm text-gray-500 flex items-center gap-2">
            Carregar mais conteúdo <FiArrowUpRight />
          </p>

          <h2 className="text-3xl text-black font-light text-center mt-4">
            Acompanhe nossas publicações
          </h2>

          <p className="text-gray-500 text-sm text-center w-80">
            Receba análises e conteúdos exclusivos diretamente no seu e-mail
          </p>

          <div className="flex gap-2 mt-3">
            <input
              type="email"
              placeholder="Digite seu e-mail"
              className="bg-white rounded-full px-5 py-3 w-60 text-sm outline-none"
            />

            <button
              type="button"
              className="bg-black text-white rounded-full px-6 py-3 text-sm"
            >
              Assinar
            </button>
          </div>

        </div>
      </div>

    </main>
  )
}
