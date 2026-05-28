const { test, expect } = require('@playwright/test');

// 🐢 Câmera lenta de 3000ms (3 segundos) para CADA ação do Playwright
test.use({ launchOptions: { slowMo: 3000 } });

test('Deve fazer login no SENAI, acessar o painel do aluno e buscar na estante virtual', async ({ page }) => {
 
  // 1. O Palco: Acessando a página de login do SENAI
  const urlLogin = 'https://portal.ufac.br/aluno/login.action?error=';
 
  console.log('🎬 Iniciando a navegação (em câmera lenta)...');
  await page.goto(urlLogin);

  // 🎯 2. Seletores Cirúrgicos (IDs específicos para evitar o erro de duplicidade)
  const inputEmail = page.locator('#username-base');
 const inputSenha = page.locator('input[type="password"]');
 
  console.log('✍️ Inserindo e-mail e senha...');
  await inputEmail.fill('email');
  await inputSenha.fill('senha');

  // 3. Efetuando o Login
  const botaoEntrar = page.getByRole('button', { name: /entrar|login|acessar/i });
  await botaoEntrar.click();

  console.log('🔄 Aguardando o redirecionamento pós-login...');
 
  // 4. Clique em "Aluno"
  const opcaoAluno = page.getByText('Aluno', { exact: true });
  await opcaoAluno.click();

  console.log('📖 Acessando a Estante Virtual...');

  // 5. Pesquisando a Estante Virtual
  const estanteVirtual = page.getByText('Estante Virtual', { exact: false });
  await estanteVirtual.click();

  // 6. Buscando o livro de Teste de Front-end
  const barraPesquisa = page.locator('input[type="search"], input[placeholder*="buscar"], input[placeholder*="pesquisar"]');
 
  console.log('🔍 Buscando pelo livro "Teste de Front-end"...');
  await barraPesquisa.fill('Teste de Front-end');
 
  // Pressiona Enter para executar a busca
  await barraPesquisa.press('Enter');

  // 7. Pausa final de 5 segundos para você ver o resultado na tela antes do navegador fechar
  console.log('👀 Pausa final para o aluno admirar a tela...');
  await page.waitForTimeout(5000);

  // 8. Registro de Evidência (Screenshot)
  await page.screenshot({ path: 'resultado_busca_livro.png', fullPage: true });
  console.log('📸 Screenshot salvo com sucesso em resultado_busca_livro.png!');
});