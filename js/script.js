const formulario = document.querySelector('.formulario');

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const botao = formulario.querySelector('button[type="submit"]');
  const textoOriginal = botao.textContent;

  const payload = {
    access_key: 'daf77611-89f9-48b2-b870-a7ad3647e04f',
    name: document.getElementById('nome').value.trim(),
    email: document.getElementById('email').value.trim(),
    message: document.getElementById('mensagem').value.trim(),
  };

  botao.disabled = true;
  botao.textContent = 'Enviando...';

  const controlador = new AbortController();
  const limiteTempo = setTimeout(() => controlador.abort(), 20000);

  try {
    const resposta = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controlador.signal,
    });

    const dadosResposta = await resposta.json().catch(() => null);
    console.log('Status HTTP:', resposta.status, 'Resposta:', dadosResposta);

    if (!resposta.ok || !dadosResposta?.success) {
      throw new Error(dadosResposta?.message || `Erro HTTP: ${resposta.status}`);
    }

    alert('Mensagem enviada com sucesso!');
    formulario.reset();
  } catch (erro) {
    console.error('Erro no envio:', erro);
    if (erro.name === 'AbortError') {
      alert('O servidor não respondeu em 20 segundos.');
    } else {
      alert('Não foi possível enviar. Veja os detalhes no Console (F12).');
    }
  } finally {
    clearTimeout(limiteTempo);
    botao.disabled = false;
    botao.textContent = textoOriginal;
  }
});