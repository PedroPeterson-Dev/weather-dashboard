const API_KEY = 'e00b7144a8f088ea856f0fb432d36561';
const CIDADE = 'Fortaleza';
const URL = `https://api.openweathermap.org/data/2.5/weather?q=${CIDADE}&appid=${API_KEY}&units=metric&lang=pt_br`;

async function buscarClima() {
  try {
    const resposta = await fetch(URL);
    const dados = await resposta.json();

    if (dados.cod !== 200) {
      document.getElementById('loading').textContent = 'Erro ao buscar dados. Verifique sua API Key.';
      return;
    }

    document.getElementById('temperatura').textContent = `${Math.round(dados.main.temp)}°C`;
    document.getElementById('descricao').textContent = dados.weather[0].description;
    document.getElementById('sensacao').textContent = `🌡 Sensação térmica: ${Math.round(dados.main.feels_like)}°C`;
    document.getElementById('umidade').textContent = `💧 Umidade: ${dados.main.humidity}%`;
    document.getElementById('vento').textContent = `💨 Vento: ${dados.wind.speed} m/s`;

    document.getElementById('loading').classList.add('hidden');
    document.getElementById('weather-data').classList.remove('hidden');

  } catch (erro) {
    document.getElementById('loading').textContent = 'Erro de conexão.';
  }
}

buscarClima();