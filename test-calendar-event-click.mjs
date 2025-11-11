import { chromium } from 'playwright';

(async () => {
  console.log('🚀 Iniciando teste de clique em evento do calendário...');
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // 1. Fazer login
    console.log('1️⃣ Navegando para a página de login...');
    await page.goto('http://localhost:5000/');
    await page.waitForLoadState('networkidle');

    console.log('2️⃣ Fazendo login...');
    await page.fill('input[type="email"]', 'daviemericko@gmail.com');
    await page.fill('input[type="password"]', '123456');
    await page.click('button:has-text("Entrar")');
    
    // Aguardar redirecionamento após login
    await page.waitForTimeout(3000);
    console.log('✅ Login realizado');

    // 2. Navegar para o calendário
    console.log('3️⃣ Navegando para o calendário...');
    await page.goto('http://localhost:5000/plataforma/calendario');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    console.log('4️⃣ Página do calendário carregada');

    // 3. Verificar se há eventos workspace
    console.log('5️⃣ Procurando eventos workspace...');
    
    // Capturar logs do console
    const logs = [];
    page.on('console', msg => {
      logs.push(msg.text());
      console.log('📝 Console:', msg.text());
    });

    // Procurar por cards de eventos
    const eventCards = await page.locator('[data-testid^="card-event-"]').all();
    console.log(`📊 Encontrados ${eventCards.length} eventos no calendário`);

    if (eventCards.length === 0) {
      console.log('⚠️ Nenhum evento encontrado no calendário');
      console.log('💡 Verifique se há eventos workspace no Supabase');
      await browser.close();
      return;
    }

    // 4. Tentar clicar no primeiro evento
    console.log('6️⃣ Tentando clicar no primeiro evento...');
    const firstEvent = eventCards[0];
    
    // Verificar se é workspace event (cursor pointer)
    const classList = await firstEvent.getAttribute('class');
    const isClickable = classList.includes('cursor-pointer');
    
    console.log(`   📌 Evento é clicável (workspace): ${isClickable}`);
    console.log(`   📌 Classes do card: ${classList}`);

    // Pegar o título do evento
    const titleElement = await firstEvent.locator('[data-testid^="text-event-title-"]').first();
    const eventTitle = await titleElement.textContent();
    console.log(`   📌 Título do evento: ${eventTitle}`);

    // Capturar a URL atual antes do clique
    const urlBeforeClick = page.url();
    console.log(`   📌 URL antes do clique: ${urlBeforeClick}`);

    // Clicar no evento
    await firstEvent.click();
    console.log('   ✅ Clique realizado');

    // Aguardar navegação ou mudança de URL
    await page.waitForTimeout(2000);
    
    const urlAfterClick = page.url();
    console.log(`   📌 URL depois do clique: ${urlAfterClick}`);

    // 5. Verificar resultado
    console.log('\n📋 RESULTADO DO TESTE:');
    console.log('─────────────────────────────────────');
    
    if (urlBeforeClick !== urlAfterClick) {
      console.log('✅ SUCESSO! O evento redirecionou para outra página');
      console.log(`   De: ${urlBeforeClick}`);
      console.log(`   Para: ${urlAfterClick}`);
      
      if (urlAfterClick.includes('/workspace/')) {
        console.log('🎉 PERFEITO! Redirecionou para o workspace corretamente!');
      } else {
        console.log('⚠️ Redirecionou, mas não para o workspace');
      }
    } else {
      console.log('❌ FALHA! O clique no evento NÃO causou redirecionamento');
      console.log('   A URL permaneceu a mesma');
      
      // Verificar se o evento tinha source workspace
      if (isClickable) {
        console.log('   ⚠️ O evento deveria ser clicável (tem cursor-pointer)');
        console.log('   🔍 Verifique os logs do console para ver se handleEventClick foi chamado');
      } else {
        console.log('   ℹ️ O evento não é workspace (não tem cursor-pointer)');
      }
    }

    console.log('\n📝 Logs do console capturados:');
    const relevantLogs = logs.filter(log => 
      log.includes('[CalendarPage]') || 
      log.includes('Event clicked') ||
      log.includes('Redirecting') ||
      log.includes('workspace')
    );
    
    if (relevantLogs.length > 0) {
      relevantLogs.forEach(log => console.log('   ', log));
    } else {
      console.log('   ⚠️ Nenhum log relevante encontrado');
      console.log('   💡 Isso pode indicar que handleEventClick não foi chamado');
    }

  } catch (error) {
    console.error('\n❌ ERRO NO TESTE:', error.message);
    console.error(error.stack);
  } finally {
    await browser.close();
    console.log('\n🏁 Teste finalizado');
  }
})();
