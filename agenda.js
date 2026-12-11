// Agenda cultural comunitária
// Para ligar a uma planilha do Google: Arquivo > Compartilhar > Publicar na Web > formato CSV,
// e cole o endereço abaixo. Colunas, nesta ordem: data (dd/mm/aaaa), hora, atividade, local, valor, link
const PLANILHA = "";

const EXEMPLO = `data,hora,atividade,local,valor,link
16/01/2027,09:00,Ensaio do teatro – contação de histórias,Salão da igreja,Gratuito,
20/01/2027,15:00,Roda de música: violão e percussão corporal,Salão da igreja,Gratuito,
23/01/2027,15:00,Ensaio da banda para o show de talentos,Salão da igreja,Gratuito,
30/01/2027,19:00,Show de talentos,Salão da igreja,Gratuito,
06/02/2027,14:00,Tarde cultural – teatro e música para as famílias,Comunidade atendida,Gratuito,`;

function lerCSV(texto) {
  const linhas = [[""]]; let aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i], l = linhas[linhas.length - 1];
    if (c === '"') { if (aspas && texto[i + 1] === '"') { l[l.length - 1] += '"'; i++; } else aspas = !aspas; }
    else if (c === "," && !aspas) l.push("");
    else if (c === "\n" && !aspas) linhas.push([""]);
    else if (c !== "\r") l[l.length - 1] += c;
  }
  return linhas.slice(1);
}

function tipo(nome) {
  const n = nome.toLowerCase();
  if (/teatro|hist[oó]ria|pe[cç]a|encena/.test(n)) return ["teatro", "Teatro"];
  if (/m[uú]sica|banda|violão|violao|percuss|canto|coral|louvor/.test(n)) return ["musica", "Música"];
  return ["festa", "Evento"];
}

function mostrar(texto) {
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const eventos = lerCSV(texto).map(([data = "", hora = "", nome = "", local = "", valor = "", link = ""]) => {
    const [d, m, a] = data.trim().split("/").map(Number);
    return { quando: new Date(a, m - 1, d), hora: hora.trim(), nome: nome.trim(), local: local.trim(), valor: valor.trim(), link: link.trim() };
  }).filter(e => e.nome && !isNaN(e.quando) && e.quando >= hoje)
    .sort((x, y) => x.quando - y.quando || x.hora.localeCompare(y.hora));

  const ul = document.getElementById("agenda"); ul.replaceChildren();
  if (!eventos.length) {
    const li = document.createElement("li"); li.className = "vazio";
    li.textContent = "Nenhuma atividade marcada no momento. Volte em breve!"; ul.append(li); return;
  }
  for (const e of eventos) {
    const [classe, rotulo] = tipo(e.nome);
    const li = document.createElement("li"); li.className = "evento " + classe;
    const dt = document.createElement("time"); dt.className = "data";
    dt.dateTime = e.quando.toISOString().slice(0, 10);
    const dia = document.createElement("b"); dia.textContent = String(e.quando.getDate()).padStart(2, "0");
    const mes = document.createElement("span"); mes.textContent = e.quando.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
    const sem = document.createElement("small"); sem.textContent = e.quando.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
    dt.append(dia, mes, sem);
    const info = document.createElement("div"); info.className = "info";
    const t = document.createElement("strong"); t.textContent = e.nome;
    const tags = document.createElement("div"); tags.className = "tags";
    const tag = (txt, c = "") => { if (!txt) return; const s = document.createElement("span"); s.className = "tag " + c; s.textContent = txt; tags.append(s); };
    tag(rotulo, "tipo"); tag(e.hora && "🕒 " + e.hora); tag(e.local && "📍 " + e.local); tag(e.valor);
    info.append(t, tags);
    if (/^https?:\/\//.test(e.link)) { const a = document.createElement("a"); a.href = e.link; a.textContent = "Saiba mais"; a.rel = "noopener"; info.append(a); }
    li.append(dt, info); ul.append(li);
  }
}

// ---------- Área da equipe (demonstração: os dados ficam só neste navegador) ----------
const corpo = document.getElementById("pl"), CAMPOS = ["Data", "Hora", "Atividade", "Local", "Valor"];
function linha(v = []) {
  const tr = document.createElement("tr");
  CAMPOS.forEach((n, i) => {
    const td = document.createElement("td"), c = document.createElement("input");
    c.value = v[i] || ""; c.setAttribute("aria-label", n);
    c.placeholder = ["dd/mm/aaaa", "hh:mm", "Ex.: Ensaio do teatro", "Ex.: Salão da igreja", "Gratuito"][i];
    c.oninput = atualizar; td.append(c); tr.append(td);
  });
  corpo.append(tr);
}
function atualizar() {
  const csv = "cabecalho\n" + [...corpo.rows].map(r => [...r.querySelectorAll("input")]
    .map(c => '"' + c.value.trim().replaceAll('"', '""') + '"').join(",")).join("\n");
  try { localStorage.setItem("agenda-cultural-demo", csv); } catch {}
  mostrar(csv);
}
function carregar(csv) { corpo.replaceChildren(); lerCSV(csv).forEach(l => linha(l)); linha(); atualizar(); }
function modoEquipe() {
  document.body.classList.add("modo-equipe");
  let salvo = null; try { salvo = localStorage.getItem("agenda-cultural-demo"); } catch {}
  carregar(salvo || EXEMPLO);
}
document.getElementById("mais").onclick = () => { linha(); corpo.lastChild.querySelector("input").focus(); };
document.getElementById("zera").onclick = () => { try { localStorage.removeItem("agenda-cultural-demo"); } catch {} carregar(EXEMPLO); };
window.addEventListener("hashchange", () => { if (location.hash === "#equipe") modoEquipe(); });

if (location.hash === "#equipe") modoEquipe();
else if (!PLANILHA) mostrar(EXEMPLO);
else {
  document.getElementById("aviso").remove();
  fetch(PLANILHA).then(r => { if (!r.ok) throw 0; return r.text(); }).then(mostrar)
    .catch(() => { document.getElementById("agenda").innerHTML = '<li class="vazio">Não foi possível carregar a agenda agora.</li>'; });
}
