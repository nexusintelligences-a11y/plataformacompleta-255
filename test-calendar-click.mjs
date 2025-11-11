import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('📱 Navegando para a página de login...');
  await page.goto('http://localhost:5000/');
  
  console.log('🔐 Fazendo login...');
  await page.fill('input[type="email"]', 'daviemericko@gmail.com');
  await page.fill('input[type="password"]', '123456');
  await page.click('button:has-text("Entrar")');
  
  console.log('⏳ Aguardando redirecionamento...');
  await page.waitForTimeout(2000);
  
  console.log('📅 Navegando para o calendário...');
  await page.goto('http://localhost:5000/plataforma/calendario');
  
  console.log('⏳ Aguardando eventos carregarem...');
  await page.waitForTimeout(3000);
  
  // Capturar eventos disponíveis
  const events = await page.locator('.cursor-pointer:has-text("Implementar")').first();
  const eventCount = await page.locator('.cursor-pointer').count();
  
  console.log(`📊 Encontrados ${eventCount} elementos clicáveis no calendário`);
  
  if (eventCount === 0) {
    console.log('❌ ERRO: Nenhum evento encontrado no calendário');
    await page.screenshot({ path: 'calendar-no-events.png' });
  } else {
    console.log('✅ Eventos encontrados, tentando clicar...');
    
    // Setup console log listener
    const logs = [];
    page.on('console', msg => logs.push(msg.text()));
    
    // Clicar no primeiro evento
    await events.click();
    
    console.log('⏳ Aguardando após o clique...');
    await page.waitForTimeout(2000);
    
    // Verificar logs
    const clickLog = logs.find(log => log.includes('Board event clicked') || log.includes('Database event clicked'));
    
    if (clickLog) {
      console.log('✅ SUCESSO: Evento onClick foi disparado!');
      console.log(`📝 Log: ${clickLog}`);
    } else {
      console.log('❌ ERRO: onClick NÃO foi disparado');
      console.log('📝 Logs capturados:', logs);
    }
    
    // Verificar URL
    const currentUrl = page.url();
    console.log(`📍 URL atual: ${currentUrl}`);
    
    if (currentUrl.includes('/plataforma/workspace/board') || currentUrl.includes('/plataforma/workspace/database')) {
      console.log('✅ SUCESSO: Redirecionamento funcionou!');
    } else {
      console.log('❌ ERRO: Não houve redirecionamento');
    }
    
    await page.screenshot({ path: 'calendar-after-click.png' });
  }

  await browser.close();
})();
