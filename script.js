// script.js
const input = document.getElementById('cidade');
const btn = document.getElementById('buscar');
const resultado = document.getElementById('resultado');
const anoEl = document.getElementById('ano');

anoEl.textContent = new Date().getFullYear();

const API_KEY = "6a7136e01a7498600aa3467e57b9e971"; // <- coloque sua chave aqui

btn.addEventListener('click', () => buscarClima());
input.addEventListener('keydown', (e) => { if(e.key === 'Enter') buscarClima(); });

async function buscarClima(){
  const cidade = input.value.trim();
  if(!cidade){
    mostrarMensagem("Digite o nome de uma cidade.");
    return;
  }

  mostrarMensagem("Buscando...");

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${API_KEY}&units=metric&lang=pt_br`;
    const res = await fetch(url);
    if(!res.ok){
      if(res.status === 404) mostrarMensagem("Cidade não encontrada 😢");
      else mostrarMensagem("Erro ao buscar dados. Tente novamente.");
      return;
    }

    const data = await res.json();
    exibirResultado(data);
  } catch(err){
    console.error(err);
    mostrarMensagem("Erro de rede. Verifique sua conexão.");
  }
}

function mostrarMensagem(text){
  resultado.innerHTML = `<p class="placeholder">${text}</p>`;
}

function exibirResultado(d){
  // Campos úteis: d.name, d.main.temp, d.main.feels_like, d.weather[0].description, d.weather[0].icon
  const nome = d.name;
  const temp = Math.round(d.main.temp);
  const sensacao = Math.round(d.main.feels_like);
  const desc = d.weather[0].description;
  const icone = d.weather[0].icon; // exemplo: "04d"

  resultado.innerHTML = `
    <h2>${nome}</h2>
    <p style="font-size:28px;margin:6px 0">${temp}°C</p>
    <p style="margin:6px 0">Sensação: ${sensacao}°C</p>
    <p style="text-transform:capitalize;margin:6px 0">${desc}</p>
    <img src="https://openweathermap.org/img/wn/${icone}@2x.png" alt="${desc}" />
  `;
}
