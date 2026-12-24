import { useEffect } from "react";
import "./style.css";

export default function App() {
  useEffect(() => {
    const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
    function atualizar() {
      const sel = [...document.querySelectorAll("#opcoes input:checked")];
      const porPessoa = sel.reduce((s, i) => s + +i.value, 0);
      const pessoas = +document.getElementById("pessoas").value;
      const data = document.getElementById("data").value;
      const total = porPessoa * pessoas;
      document.getElementById("total").textContent = fmt(total);
      document.getElementById("resumo").textContent = `estimativa para ${pessoas} pessoa${pessoas > 1 ? "s" : ""} · ${fmt(porPessoa)}/pessoa`;
      const paradas = sel.map((i) => i.dataset.nome).join(", ") || "a definir";
      const dataTxt = data ? new Date(data + "T12:00:00").toLocaleDateString("pt-BR") : "a definir";
      const msg = `Olá! Montei minha rota na Buriti Alto Viagens:\n• Paradas: ${paradas}\n• Data de início: ${dataTxt}\n• Pessoas: ${pessoas}\n• Estimativa do site: ${fmt(total)}\nPode confirmar disponibilidade e valor final?`;
      document.getElementById("enviar").href = "https://wa.me/5598970012213?text=" + encodeURIComponent(msg);
    }
    const els = document.querySelectorAll("#opcoes input,#pessoas,#data");
    els.forEach((el) => el.addEventListener("change", atualizar));
    atualizar();
    return () => els.forEach((el) => el.removeEventListener("change", atualizar));
  }, []);
  return (<>
<header>
  <a className="logo" href="#inicio"><img src="/images/favicon.png" alt="Símbolo Buriti Alto" /><span style={{letterSpacing:0,textTransform:'none'}}><b>Buriti Alto</b><span>Viagens · Barreirinhas</span></span></a>
  <nav><a href="#roteiros">Roteiros</a><a href="#monte">Monte sua rota</a><a href="#galeria">Galeria</a><a href="#faq">Dúvidas</a></nav>
  <a className="btn claro" style={{padding:'11px 18px'}} href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20conhecer%20os%20roteiros%20da%20Buriti%20Alto%20Viagens." target="_blank" rel="noopener">WhatsApp</a>
</header>

<section className="hero" id="inicio">
  <img className="bg" src="/images/hero.webp" alt="Lagoa verde entre dunas com palmeiras nos Lençóis Maranhenses, vista aérea" />
  <div className="hero-in">
    <span className="coord mono">PONTO DE PARTIDA · 2°45′S 42°49′W · BARREIRINHAS/MA</span>
    <h1>Siga a rota.<br />As dunas fazem <em>o resto.</em></h1>
    <p>A Buriti Alto Viagens desenha seu caminho pelos Lençóis Maranhenses parada por parada: lagoas, rio, farol, vila de pescadores e o pôr do sol que fecha o dia.</p>
    <div className="hero-cta">
      <a className="btn dourado" href="#roteiros">Ver as paradas da rota ↓</a>
      <a className="btn claro" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20montar%20um%20roteiro%20pelos%20Len%C3%A7%C3%B3is%20Maranhenses." target="_blank" rel="noopener">Montar pelo WhatsApp</a>
    </div>
    <div className="hero-meta">
      <div><b>5</b>paradas clássicas</div>
      <div><b>4×4</b>e lancha rápida</div>
      <div><b>Jun–set</b>lagoas no auge</div>
    </div>
  </div>
</section>

<main className="rota" id="roteiros">
  <div className="legenda">
    <h2>Legenda do mapa</h2>
    <ul>
      <li><b>Paradas 01–04</b> — passeios de meio dia ou dia inteiro</li>
      <li><b>Parada 05</b> — pacote completo de 3 dias</li>
      <li><b>Parada 06</b> — monte sua rota e simule o valor</li>
      <li><b>Paradas 07–09</b> — diferenciais, galeria e dúvidas</li>
    </ul>
    <p className="mono" style={{fontSize:'.8rem',margin:'14px 0 0'}}>Valores fictícios de demonstração, por pessoa. Confirme datas e disponibilidade no WhatsApp.</p>
  </div>

  <section className="parada">
    <div className="pin"><span>01</span></div>
    <div className="tag">Parada 01 · 2°32′S 43°07′W · Grandes Lençóis</div>
    <h2>Lagoa Bonita &amp; Lagoa Azul</h2>
    <p>O cartão-postal: subida da duna, lagoas de água de chuva em tons de azul e verde e banho sem pressa até o sol encostar na areia.</p>
    <article className="card">
      <img src="/images/lagoa-bonita.webp" alt="Lagoa Bonita entre dunas" />
      <div className="card-in">
        <h3>Circuito das lagoas</h3>
        <ul><li>Saída de Barreirinhas em 4×4 (jardineira)</li><li>Trilha curta sobre as dunas com guia local</li><li>Banho em 2–3 lagoas, conforme o nível da água</li><li>Pôr do sol no alto da duna</li></ul>
        <div className="detalhes"><span>⏱ 4h30</span><span>SAÍDA 14H</span><span>GRUPO ATÉ 12</span></div>
        <div className="preco">R$ 189 <small>/ pessoa</small></div>
        <p><a className="btn" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20reservar%20a%20Parada%2001%20%E2%80%94%20Lagoa%20Bonita%20e%20Lagoa%20Azul%20(R%24%20189%2Fpessoa)." target="_blank" rel="noopener">Reservar esta parada</a></p>
      </div>
    </article>
  </section>

  <section className="parada">
    <div className="pin"><span>02</span></div>
    <div className="tag">Parada 02 · Rio Preguiças · Vassouras → Caburé</div>
    <h2>De lancha pelo Rio Preguiças</h2>
    <p>Margens de mangue e buritizais, os Pequenos Lençóis de Vassouras, o farol de Mandacaru e o encontro do rio com o mar em Caburé.</p>
    <article className="card">
      <img src="/images/rio-preguicas.webp" alt="Lancha no Rio Preguiças" />
      <div className="card-in">
        <h3>Vassouras, Mandacaru &amp; Caburé</h3>
        <ul><li>Lancha rápida saindo da beira-rio de Barreirinhas</li><li>Subida ao Farol Preguiças (vista de 360°)</li><li>Tempo livre na praia de Caburé</li><li>Parada para almoço opcional (não incluso)</li></ul>
        <div className="detalhes"><span>⏱ DIA INTEIRO</span><span>SAÍDA 8H30</span><span>COLETE INCLUSO</span></div>
        <div className="preco">R$ 165 <small>/ pessoa</small></div>
        <p><a className="btn" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20reservar%20a%20Parada%2002%20%E2%80%94%20Rio%20Pregui%C3%A7as%20at%C3%A9%20Cabur%C3%A9%20(R%24%20165%2Fpessoa)." target="_blank" rel="noopener">Reservar esta parada</a></p>
      </div>
    </article>
  </section>

  <section className="parada">
    <div className="pin"><span>03</span></div>
    <div className="tag">Parada 03 · 2°35′S 42°46′W · Foz do Rio Preguiças</div>
    <h2>Atins, a vila do vento</h2>
    <p>Ruas de areia, camarão grelhado famoso, kitesurf no horizonte e lagoas coladas no mar no Canto do Atins e na Ponta do Mangue.</p>
    <article className="card">
      <img src="/images/atins.webp" alt="Praia e dunas de Atins" />
      <div className="card-in">
        <h3>Bate-volta ou pernoite em Atins</h3>
        <ul><li>Travessia de lancha + 4×4 pelas dunas</li><li>Canto do Atins e Ponta do Mangue</li><li>Tempo livre na vila e na praia</li><li>Opção de dormir em pousada parceira</li></ul>
        <div className="detalhes"><span>⏱ DIA INTEIRO</span><span>SAÍDA 8H</span><span>ALMOÇO OPCIONAL</span></div>
        <div className="preco">R$ 240 <small>/ pessoa</small></div>
        <p><a className="btn" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20reservar%20a%20Parada%2003%20%E2%80%94%20Atins%20(R%24%20240%2Fpessoa)." target="_blank" rel="noopener">Reservar esta parada</a></p>
      </div>
    </article>
  </section>

  <section className="parada">
    <div className="pin"><span>04</span></div>
    <div className="tag">Parada 04 · 2°43′S 43°18′W · Lado oeste do parque</div>
    <h2>Santo Amaro, o lado sossegado</h2>
    <p>Lagoas enormes e vazias — Andorinhas, Gaivota, Emendadas — para quem quer os Lençóis sem multidão, com banho demorado.</p>
    <article className="card">
      <img src="/images/santo-amaro.webp" alt="Lagoa em Santo Amaro do Maranhão" />
      <div className="card-in">
        <h3>Circuito das lagoas de Santo Amaro</h3>
        <ul><li>Transfer Barreirinhas ⇄ Santo Amaro</li><li>4×4 local com guia credenciado do parque</li><li>3 lagoas com tempo de banho em cada uma</li><li>Retorno no fim da tarde</li></ul>
        <div className="detalhes"><span>⏱ DIA INTEIRO</span><span>SAÍDA 7H30</span><span>GRUPO REDUZIDO</span></div>
        <div className="preco">R$ 320 <small>/ pessoa</small></div>
        <p><a className="btn" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20reservar%20a%20Parada%2004%20%E2%80%94%20Santo%20Amaro%20(R%24%20320%2Fpessoa)." target="_blank" rel="noopener">Reservar esta parada</a></p>
      </div>
    </article>
  </section>

  <section className="parada">
    <div className="pin"><span>05</span></div>
    <div className="tag">Parada 05 · Rota completa · 3 dias / 2 noites</div>
    <h2>Pacote Rota do Buriti Alto</h2>
    <p>As quatro paradas numa viagem só, com hospedagem em Barreirinhas, transfers e a ordem dos passeios pensada pelo nível das lagoas e pela maré.</p>
    <article className="card">
      <img src="/images/travessia.webp" alt="Travessia pelas dunas dos Lençóis" />
      <div className="card-in">
        <h3>3 dias sem se preocupar com nada</h3>
        <ul><li>Dia 1 — chegada + Lagoa Bonita ao pôr do sol</li><li>Dia 2 — Rio Preguiças até Caburé</li><li>Dia 3 — Atins ou Santo Amaro, você escolhe</li><li>2 noites de pousada com café da manhã</li></ul>
        <div className="detalhes"><span>⏱ 3 DIAS</span><span>HOSPEDAGEM INCLUSA</span><span>TRANSFERS INCLUSOS</span></div>
        <div className="preco">R$ 1.290 <small>/ pessoa em quarto duplo</small></div>
        <p><a className="btn dourado" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20o%20pacote%20Rota%20do%20Buriti%20Alto%20de%203%20dias%20(R%24%201.290%2Fpessoa)." target="_blank" rel="noopener">Quero o pacote completo</a></p>
      </div>
    </article>
  </section>

  <section className="parada" id="monte">
    <div className="pin"><span>06</span></div>
    <div className="tag">Parada 06 · Você desenha o trajeto</div>
    <h2>Monte sua rota</h2>
    <p>Marque as paradas, escolha a data e quantas pessoas vão. A gente calcula uma estimativa na hora e você envia tudo pronto pelo WhatsApp.</p>
    <div className="sim">
      <h3>Simulador de roteiro</h3>
      <p style={{margin:0,opacity:.9}}>Estimativa por pessoa, sem hospedagem. O valor final é confirmado na conversa.</p>
      <div className="opcoes" id="opcoes">
        <label className="opcao"><input type="checkbox" value="189" data-nome="Lagoa Bonita & Lagoa Azul" defaultChecked /><span><b>01 · Lagoa Bonita &amp; Azul</b><small>R$ 189 · meio dia</small></span></label>
        <label className="opcao"><input type="checkbox" value="165" data-nome="Rio Preguiças até Caburé" defaultChecked /><span><b>02 · Rio Preguiças</b><small>R$ 165 · dia inteiro</small></span></label>
        <label className="opcao"><input type="checkbox" value="240" data-nome="Atins" /><span><b>03 · Atins</b><small>R$ 240 · dia inteiro</small></span></label>
        <label className="opcao"><input type="checkbox" value="320" data-nome="Santo Amaro" /><span><b>04 · Santo Amaro</b><small>R$ 320 · dia inteiro</small></span></label>
        <label className="opcao"><input type="checkbox" value="95" data-nome="Flutuação no Rio Formiga" /><span><b>Extra · Rio Formiga</b><small>R$ 95 · flutuação em boia</small></span></label>
        <label className="opcao"><input type="checkbox" value="140" data-nome="Quadriciclo nos Pequenos Lençóis" /><span><b>Extra · Quadriciclo</b><small>R$ 140 · Pequenos Lençóis</small></span></label>
      </div>
      <div className="sim-linha">
        <label>Data de início<input type="date" id="data" /></label>
        <label>Pessoas<select id="pessoas" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option></select></label>
        <div className="total"><span id="total">R$ 708</span><small id="resumo">estimativa para 2 pessoas</small></div>
        <a className="btn dourado" id="enviar" href="#" target="_blank" rel="noopener">Enviar rota no WhatsApp →</a>
      </div>
    </div>
  </section>

  <section className="parada">
    <div className="pin"><span>07</span></div>
    <div className="tag">Parada 07 · Por que ir com a gente</div>
    <h2>Guia local, rota pensada</h2>
    <div className="grid">
      <div className="dif"><b>Quem conhece o caminho</b><p>Guias de Barreirinhas que leem duna, maré e nível de lagoa — a ordem dos passeios muda para você pegar cada lugar no melhor horário.</p></div>
      <div className="dif"><b>Grupos pequenos</b><p>Turmas enxutas no 4×4 e na lancha, sem correria nas paradas e com tempo de banho de verdade.</p></div>
      <div className="dif"><b>Tudo num lugar só</b><p>Passeios, transfers São Luís ⇄ Barreirinhas e indicação de pousada combinados numa conversa só, pelo WhatsApp.</p></div>
      <div className="dif"><b>Transparência no valor</b><p>Preço fechado antes de sair, com o que está incluso listado parada por parada. Sem surpresa no caminho.</p></div>
    </div>
  </section>

  <section className="parada" id="galeria">
    <div className="pin"><span>08</span></div>
    <div className="tag">Parada 08 · Registros da rota</div>
    <h2>Galeria do trajeto</h2>
    <div className="galeria">
      <figure><img src="/images/lagoa-azul.webp" alt="Lagoa Azul" /><figcaption>Lagoa Azul</figcaption></figure>
      <figure><img src="/images/farol-mandacaru.webp" alt="Farol de Mandacaru" /><figcaption>Farol de Mandacaru</figcaption></figure>
      <figure><img src="/images/atins.webp" alt="Atins" /><figcaption>Atins</figcaption></figure>
      <figure><img src="/images/por-do-sol-rio.webp" alt="Pôr do sol no rio" /><figcaption>Pôr do sol no Preguiças</figcaption></figure>
    </div>
  </section>

  <section className="parada" id="faq">
    <div className="pin"><span>09</span></div>
    <div className="tag">Parada 09 · Antes de partir</div>
    <h2>Dúvidas de quem vai</h2>
    <details><summary>Qual é a melhor época para ver as lagoas cheias?</summary><p>De junho a setembro as lagoas estão no auge, depois das chuvas do primeiro semestre. Fora desse período ainda há passeios lindos — rio, Atins e Santo Amaro rendem o ano todo — e a gente monta a rota pelo que estiver melhor na sua data.</p></details>
    <details><summary>Como chego a Barreirinhas?</summary><p>São cerca de 260 km de São Luís, umas 4 horas de estrada. Organizamos transfer compartilhado ou privativo saindo do aeroporto ou do seu hotel em São Luís.</p></details>
    <details><summary>O que levar nos passeios?</summary><p>Roupa de banho, protetor solar, chapéu, água e uma mochila pequena. Nas dunas anda-se descalço; no 4×4 e na lancha o vento pede um corta-vento leve no fim da tarde.</p></details>
    <details><summary>Posso remarcar se chover?</summary><p>Pode. Chuva forte muda a ordem das paradas ou remarca o passeio sem custo, combinando pelo WhatsApp com antecedência.</p></details>
    <details><summary>Como reservo?</summary><p>Monte sua rota na Parada 06 ou chame direto no WhatsApp (98) 97001-2213. Confirmamos data, horário de saída e ponto de encontro na conversa.</p></details>
  </section>
</main>

<section className="final">
  <img src="/images/por-do-sol-rio.webp" alt="Pôr do sol sobre o Rio Preguiças" />
  <div className="final-in">
    <div className="tag mono" style={{color:'#ffd98a',letterSpacing:'.14em'}}>FIM DA ROTA · OU O COMEÇO DELA</div>
    <h2>Sua próxima parada é Barreirinhas.</h2>
    <p>Chame no WhatsApp, diga suas datas e quantas pessoas vão. A gente desenha o trajeto e você só segue a linha do mapa.</p>
    <p style={{marginTop:26}}><a className="btn dourado" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20desenhar%20minha%20rota%20pelos%20Len%C3%A7%C3%B3is%20com%20a%20Buriti%20Alto%20Viagens." target="_blank" rel="noopener">Falar no WhatsApp · (98) 97001-2213</a></p>
  </div>
</section>

<footer>
  <div><b style={{fontFamily:'Fraunces,serif',fontSize:'1.2rem'}}>Buriti Alto Viagens</b><br />Agência fictícia de demonstração · Barreirinhas/MA<br />WhatsApp (98) 97001-2213</div>
  <div className="mono" style={{fontSize:'.8rem'}}>2°45′S 42°49′W<br />ROTA: BARREIRINHAS → LENÇÓIS → ATINS</div>
</footer>

<a className="wa" href="https://wa.me/5598970012213?text=Ol%C3%A1!%20Quero%20conhecer%20os%20roteiros%20da%20Buriti%20Alto%20Viagens." target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
<svg viewBox="0 0 32 32"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5.1 2.4 7.2L4 29l7.1-2.3c1.5.8 3.2 1.2 4.9 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.3.8-1.6 1.5-2.2 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.7-3.3-1.4-5.5-4.7-5.6-5-.2-.2-1.4-1.8-1.4-3.5s.9-2.5 1.2-2.8c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6l1.1 2.7c.1.2.2.5 0 .8l-.5.7-.5.6c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.8-.1l2.7 1.3c.3.2.6.3.7.4 0 .2 0 .8-.3 1.5z"/></svg>
</a>

</>);
}
