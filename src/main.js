import './style.css'

async function carregarStatus() {
  const app = document.querySelector('#app')

  try {
    const resposta = await fetch('/api/health')
    const dados = await resposta.json()
    const dataHora = new Date(dados.time).toLocaleString('pt-BR')

    app.innerHTML = `
      <h1>Status da API: ${dados.status}</h1>
      <p>${dataHora}</p>
    `
  } catch (erro) {
    app.innerHTML = '<h1>Status da API: erro ao conectar</h1>'
  }
}

carregarStatus()
