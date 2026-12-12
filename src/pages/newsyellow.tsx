import { useState } from "react";
import { BsTelephone } from "react-icons/bs";
import { CiMail, CiLocationOn } from "react-icons/ci";
import Footer from "../componets/footer";
import Fundo from "../assets/noticias_amarela.png";
import Teste from "../assets/teste_card.png";

const martySupreme = Teste;
const politicas = Teste;
const relacao = Teste;
const movimentos = Teste;
const batalha = Teste;
const pecadores = Teste;
const eleicoes = Teste;

type Category = "Palestra" | "Crítica" | "Artigo";
type Period = "Todos" | "7 dias" | "30 dias";

interface NewsProps {
  id: number;
  category: Category;
  date: string;
  readTime: string;
  image: string;
  title: string;
  author: string;
  tags: string[];
  link: string;
}

const PAGE_SIZE = 6;
const MONTHS = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const tags = ["Democracia", "Participação", "Brasil"];

const daysAgo = (n: number) =>
  new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);

const newsList: NewsProps[] = [
  { id: 1, category: "Crítica", date: daysAgo(2), readTime: "12 min", image: martySupreme, title: "Resenha Crítica: Marty Supreme", author: "Bernardo Soares", tags, link: "/noticias/1" },
  { id: 2, category: "Palestra", date: daysAgo(5), readTime: "12 min", image: politicas, title: "Políticas Afirmativas no Âmbito Municipal: Desafios para a Desigualdades Históricas", author: "Carlos Mendes", tags, link: "/noticias/2" },
  { id: 3, category: "Palestra", date: daysAgo(12), readTime: "12 min", image: relacao, title: "A Relação Política-Empresa: Governança, Estabilidade e Desenvolvimento", author: "Carlos Mendes", tags, link: "/noticias/3" },
  { id: 4, category: "Artigo", date: daysAgo(25), readTime: "12 min", image: movimentos, title: "Movimentos Sociais e Representação no Século XXI", author: "Ana Silva", tags, link: "/noticias/4" },
  { id: 5, category: "Palestra", date: daysAgo(40), readTime: "12 min", image: politicas, title: "Políticas Afirmativas no Âmbito Municipal: Desafios para a Desigualdades Históricas", author: "Carlos Mendes", tags, link: "/noticias/5" },
  { id: 6, category: "Crítica", date: daysAgo(60), readTime: "12 min", image: batalha, title: "Resenha Crítica: Uma Batalha Após a Outra", author: "Bernardo Soares", tags, link: "/noticias/6" },
  { id: 7, category: "Crítica", date: daysAgo(90), readTime: "12 min", image: pecadores, title: "Resenha Crítica: Pecadores", author: "Bernardo Soares", tags, link: "/noticias/7" },
  { id: 8, category: "Artigo", date: daysAgo(120), readTime: "12 min", image: eleicoes, title: "Análise de Propostas Políticas nas Eleições 2026", author: "Bernardo Soares", tags, link: "/noticias/8" },
];

const categoryColor: Record<Category, string> = {
  Palestra: "bg-[rgba(233,87,26,1)]",
  Crítica: "bg-[rgba(157,196,45,1)]",
  Artigo: "bg-[rgba(7,70,130,1)]",
};

const formatDate = (date: string) => {
  const [year, month, day] = date.split("-");
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
};

function NewsCard({ news, onOpen }: { news: NewsProps; onOpen: (news: NewsProps) => void }) {
  return (
    <div
      onClick={() => onOpen(news)}
      className="flex min-h-[640px] cursor-pointer flex-col bg-white p-12 shadow-md transition-all duration-500 hover:-translate-y-10"
    >
      <div className="mb-6 flex items-center justify-between">
        <span
          className={`${categoryColor[news.category]} px-5 py-1.5 text-xs font-inter font-medium uppercase tracking-widest text-white`}
        >
          {news.category}
        </span>
        <span className="text-sm font-inter text-gray-400">
          {formatDate(news.date)} · {news.readTime}
        </span>
      </div>

      <img src={news.image} alt={news.title} className="mb-6 h-36 w-full object-cover" />

      <h3 className="text-4xl font-inter font-light leading-tight">{news.title}</h3>

      <div className="mt-auto flex items-end justify-between border-t border-gray-200 pt-4">
        <div>
          <p className="text-xs font-inter text-gray-400">Por</p>
          <p className="text-sm font-inter font-medium">{news.author}</p>
        </div>
        <span className="text-sm font-inter text-gray-500">Ler completo {"\u2197"}</span>
      </div>

      <div className="mt-4 flex gap-3 border-t border-gray-200 pt-4">
        {news.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-gray-100 px-3 py-1.5 text-xs font-inter text-gray-500"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Noticias() {
  const [category, setCategory] = useState<"Todos" | Category>("Todos");
  const [period, setPeriod] = useState<Period>("Todos");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const handleCategory = (c: "Todos" | Category) => {
    setCategory(c);
    setPage(1);
  };

  const handlePeriod = (p: Period) => {
    setPeriod(p);
    setPage(1);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleOpen = (news: NewsProps) => {
    console.log("abrir notícia", news.id, news.link);
  };

  const limit = new Date();
  limit.setHours(0, 0, 0, 0);
  limit.setDate(limit.getDate() - (period === "7 dias" ? 7 : 30));

  const filtered = newsList.filter(
    (news) =>
      (category === "Todos" || news.category === category) &&
      (period === "Todos" || new Date(news.date + "T00:00:00") >= limit) &&
      news.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const leftColumn = paginated.filter((_, i) => i % 2 === 0);
  const rightColumn = paginated.filter((_, i) => i % 2 === 1);

  return (
    <div className="relative overflow-x-clip">
      <div
        className="absolute left-0 top-0 h-full w-480 bg-[length:100%_100%]"
        style={{ backgroundImage: `url(${Fundo})` }}
      />
      <div className="relative flex min-h-screen flex-col">
        <div className="px-12 pt-10">
          <button className="flex size-14 items-center justify-center rounded-full bg-black text-2xl text-white">
            ←
          </button>
          <h1 className="mt-24 font-jost text-9xl font-medium leading-none text-white">
            Notícias
          </h1>
        </div>

        <div className="mx-auto mt-75 w-full max-w-[1240px]">
          <div className="mb-9 transition-all duration-500 hover:-translate-y-1">
            <input
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Pesquise por palavras-chave"
              className="w-full rounded-full bg-white px-8 py-4 text-base font-inter shadow outline-none"
            />
          </div>

          <div className="mb-24 flex items-center gap-16 text-sm font-inter">
            <div className="flex items-center gap-3">
              <span className="text-gray-500">PERÍODO</span>
              {(["Todos", "7 dias", "30 dias"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => handlePeriod(p)}
                  className={`rounded-full px-5 py-2 transition-all duration-500 hover:-translate-y-1 ${
                    period === p ? "bg-[#f5b418]" : "bg-black text-white"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-500">CATEGORIA</span>
              {(["Todos", "Palestra", "Crítica", "Artigo"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => handleCategory(c)}
                  className={`rounded-full px-5 py-2 transition-all duration-500 hover:-translate-y-1 ${
                    category === c ? "bg-[#f5b418]" : "bg-black text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[2448px]">
            {filtered.length === 0 ? (
              <p className="py-24 text-center text-xl font-inter text-gray-500">
                Nenhum conteúdo encontrado.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-x-28">
                <div className="mt-60 flex flex-col gap-36">
                  {leftColumn.map((news) => (
                    <NewsCard key={news.id} news={news} onOpen={handleOpen} />
                  ))}
                </div>
                <div className="flex flex-col gap-36">
                  {rightColumn.map((news) => (
                    <NewsCard key={news.id} news={news} onOpen={handleOpen} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-30 flex flex-col items-center gap-4 text-sm font-inter text-gray-500">
            <p>
              {paginated.length} de {filtered.length} conteúdos · Página {currentPage} de {totalPages}
            </p>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`rounded px-3 py-1 transition-all duration-500 hover:-translate-y-1 ${
                    n === currentPage ? "bg-[#f5b418] text-black" : "bg-black text-white"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto px-12 pb-2 pt-48 text-white">
          <p className="mx-auto mb-12 max-w-4xl text-center font-inter text-4xl font-regular leading-tight">
            Quer conhecer melhor nosso trabalho, propor <br />
            parcerias ou participar de nossas atividades?
          </p>

          <div className="mb-20 flex items-center justify-center gap-16 font-inter text-base">
            <div className="flex items-center gap-3">
              <CiMail className="text-3xl" />
              <span>contato@entidade.org</span>
            </div>
            <div className="flex items-center gap-3">
              <BsTelephone className="text-2xl" />
              <span>+55 (11) 1234-5678</span>
            </div>
            <div className="flex items-center gap-3">
              <CiLocationOn className="text-3xl" />
              <span>
                Rua da Academia, 123 São Paulo, <br />
                SP Brasil
              </span>
            </div>
          </div>

          <Footer></Footer>
        </div>
      </div>
    </div>
  );
}
