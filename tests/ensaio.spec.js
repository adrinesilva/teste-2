const { test, expect } = require('@playwright/test');

// Câmera lenta de 2 segundos para acompanhar o fluxo
test.use({ launchOptions: { slowMo: 2000 } });

test('Deve fazer login no Portal UFAC e buscar na estante virtual', async ({ page }) => {
  
  // 1. Acessando a página de login
  const urlLogin = 'https://portal.ufac.br/aluno/login.action';
  console.log('🎬 Navegando para o portal da UFAC...');
  await page.goto(urlLogin, { waitUntil: 'networkidle' });

  // 2. Localizadores Atualizados
  // O ID correto é #j_username (geralmente em minúsculo no sistema SIGAA/UFAC)
  const inputCPF = page.locator('#j_username'); 
  const inputSenha = page.locator('input[type="password"]');
  const botaoEntrar = page.locator('input[type="submit"], button[type="submit"], .btn-login');

  console.log('✍️ Inserindo CPF e Senha...');

  // Espera o campo de CPF estar pronto
  await inputCPF.waitFor({ state: 'visible', timeout: 15000 });
  await inputCPF.fill('');

  // Preenche a senha
  await inputSenha.waitFor({ state: 'visible' });
  await inputSenha.fill('');

  // 3. Clique no botão de acesso
  console.log('🚀 Clicando no botão Entrar...');
  await botaoEntrar.click();

  // 4. Navegação no Painel do Aluno
  console.log('🔄 Aguardando o carregamento do Painel...');
  
  // Espera carregar o menu de módulos ou o texto "Aluno"
  const menuAluno = page.getByText('Aluno', { exact: true });
  await menuAluno.waitFor({ state: 'visible' });
  await menuAluno.click();

  // 5. Estante Virtual
  console.log('📖 Acessando a Estante Virtual...');
  const linkEstante = page.getByText('Estante Virtual', { exact: false });
  await linkEstante.waitFor({ state: 'visible' });
  await linkEstante.click();

  // 6. Busca do Livro
  console.log('🔍 Buscando pelo livro "Teste de Front-end"...');
  
  // Tenta localizar a barra de busca por atributos comuns
  const barraPesquisa = page.locator('input[placeholder*="buscar"], input[type="search"], .search-field').first();
  
  await barraPesquisa.waitFor({ state: 'visible' });
  await barraPesquisa.fill('Teste de Front-end');
  await barraPesquisa.press('Enter');

  // 7. Registro Final
  console.log('👀 Pausa para visualizar o resultado...');
  await page.waitForTimeout(5000);

  // Screenshot de confirmação
  await page.screenshot({ path: 'sucesso_ufac.png', fullPage: true });
  console.log('📸 Screenshot salvo: sucesso_ufac.png');
});