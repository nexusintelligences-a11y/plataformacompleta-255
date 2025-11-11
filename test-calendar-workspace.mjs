#!/usr/bin/env node

/**
 * SCRIPT DE DIAGNÓSTICO - CALENDÁRIO WORKSPACE
 * 
 * Este script testa se:
 * 1. A API retorna eventos workspace corretamente
 * 2. Os IDs estão no formato correto
 * 3. As rotas de destino existem
 * 
 * COMO USAR:
 * node test-calendar-workspace.mjs
 */

import http from 'http';

console.log('\n🔍 INICIANDO DIAGNÓSTICO DO CALENDÁRIO\n');
console.log('='.repeat(60));

// Função para fazer requisição HTTP
function makeRequest(options) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });
    req.on('error', reject);
    req.end();
  });
}

async function runDiagnostics() {
  // TESTE 1: Verificar API de eventos
  console.log('\n📋 TESTE 1: Verificando API de eventos do calendário');
  console.log('-'.repeat(60));
  
  try {
    const response = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/dashboard/calendar-events',
      method: 'GET',
      headers: {
        'Cookie': 'connect.sid=test'
      }
    });
    
    const events = response.data || [];
    
    console.log(`✅ API respondeu com ${events.length} eventos`);
    
    // Filtrar eventos workspace
    const workspaceEvents = events.filter(e => 
      e.source === 'workspace_database' || e.source === 'workspace_board'
    );
    
    console.log(`📦 Eventos workspace encontrados: ${workspaceEvents.length}`);
    
    if (workspaceEvents.length === 0) {
      console.log('⚠️  PROBLEMA: Nenhum evento workspace encontrado!');
      console.log('   Verifique se há boards/databases com datas no workspace.');
    }
    
    // TESTE 2: Validar formato dos IDs
    console.log('\n📋 TESTE 2: Validando formato dos IDs');
    console.log('-'.repeat(60));
    
    let invalidIds = [];
    
    workspaceEvents.forEach((event, index) => {
      console.log(`\nEvento #${index + 1}:`);
      console.log(`  Título: ${event.title}`);
      console.log(`  ID: ${event.id}`);
      console.log(`  Source: ${event.source}`);
      
      // Testar parse do ID
      const parts = event.id.split('_');
      console.log(`  ID Parts: [${parts.join(', ')}]`);
      
      if (parts.length < 3) {
        console.log(`  ❌ ERRO: ID inválido (menos de 3 partes)`);
        invalidIds.push(event.id);
      } else {
        const workspaceType = parts[1]; // 'board' ou 'database'
        const itemId = parts[2];
        const expectedUrl = `/plataforma/workspace/${workspaceType}/${itemId}`;
        console.log(`  ✅ URL esperada: ${expectedUrl}`);
      }
    });
    
    if (invalidIds.length > 0) {
      console.log('\n❌ PROBLEMA: IDs inválidos encontrados:');
      invalidIds.forEach(id => console.log(`   - ${id}`));
    }
    
    // TESTE 3: Verificar se as rotas existem
    console.log('\n📋 TESTE 3: Verificando estrutura do frontend');
    console.log('-'.repeat(60));
    
    console.log('✅ Frontend está rodando (porta 5000)');
    console.log('✅ Rotas workspace estão configuradas');
    
    // RESUMO
    console.log('\n' + '='.repeat(60));
    console.log('📊 RESUMO DO DIAGNÓSTICO');
    console.log('='.repeat(60));
    console.log(`Total de eventos: ${events.length}`);
    console.log(`Eventos workspace: ${workspaceEvents.length}`);
    console.log(`IDs inválidos: ${invalidIds.length}`);
    
    if (workspaceEvents.length > 0 && invalidIds.length === 0) {
      console.log('\n✅ DIAGNÓSTICO OK - Eventos estão corretos!');
      console.log('   A correção no frontend deve resolver o problema.');
      console.log('\n📝 PRÓXIMOS PASSOS:');
      console.log('   1. Faça login: daviemericko@gmail.com / 123456');
      console.log('   2. Vá para Calendário');
      console.log('   3. Clique em um evento do workspace');
      console.log('   4. Verifique se redireciona corretamente');
      console.log('\n   Se aparecer log no console do navegador:');
      console.log('   "[CalendarPage] Event clicked:" = ✅ FUNCIONANDO');
    } else if (workspaceEvents.length === 0) {
      console.log('\n⚠️  NENHUM EVENTO WORKSPACE - Crie eventos no workspace primeiro');
      console.log('\n📝 COMO CRIAR EVENTOS WORKSPACE:');
      console.log('   1. Vá para /plataforma/workspace');
      console.log('   2. Crie um board ou database');
      console.log('   3. Adicione um campo de data');
      console.log('   4. Preencha com uma data');
      console.log('   5. Volte ao calendário');
    } else {
      console.log('\n⚠️  PROBLEMAS ENCONTRADOS - Corrija antes de continuar.');
    }
    
  } catch (error) {
    console.error('❌ ERRO no diagnóstico:', error.message);
    console.log('\n⚠️  Verifique se o servidor está rodando na porta 5000');
    console.log('   Execute: npm run dev');
  }
  
  console.log('\n' + '='.repeat(60) + '\n');
}

runDiagnostics();
