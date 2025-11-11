/**
 * Script de debug para verificar por que os eventos do calendário não aparecem
 */

import fetch from 'node-fetch';

const API_URL = 'http://localhost:5000';

async function debugCalendar() {
  console.log('\n🔍 ============ DEBUG DO CALENDÁRIO ============\n');
  
  try {
    // 1. Verificar API de eventos
    console.log('1️⃣ Testando API de eventos...\n');
    const response = await fetch(`${API_URL}/api/dashboard/calendar-events`);
    const data = await response.json();
    
    console.log('📊 Resposta da API:');
    console.log(JSON.stringify(data, null, 2));
    console.log('\n');
    
    // 2. Verificar estrutura dos dados
    console.log('2️⃣ Análise dos dados:\n');
    console.log(`✅ success: ${data.success}`);
    console.log(`✅ data é array: ${Array.isArray(data.data)}`);
    console.log(`✅ Número de eventos: ${data.data?.length || 0}`);
    console.log('\n');
    
    // 3. Detalhar cada evento
    if (data.data && data.data.length > 0) {
      console.log('3️⃣ Detalhes dos eventos:\n');
      data.data.forEach((event, index) => {
        console.log(`📋 Evento ${index + 1}:`);
        console.log(`   ID: ${event.id}`);
        console.log(`   Título: ${event.title}`);
        console.log(`   Data: ${event.date}`);
        console.log(`   Hora: ${event.time}`);
        console.log(`   Source: ${event.source}`);
        console.log(`   É workspace? ${event.source === 'workspace_database' || event.source === 'workspace_board' ? '✅ SIM' : '❌ NÃO'}`);
        console.log('');
      });
    } else {
      console.log('❌ Nenhum evento encontrado!\n');
    }
    
    // 4. Verificar problema comum
    console.log('4️⃣ Diagnóstico:\n');
    if (data.success && data.data && data.data.length > 0) {
      console.log('✅ A API está retornando eventos corretamente');
      console.log('✅ O problema está NO FRONTEND (React não está renderizando)');
      console.log('\n💡 Possíveis causas:');
      console.log('   1. O componente CalendarPage não está recebendo os dados');
      console.log('   2. A variável hasEvents está sendo calculada incorretamente');
      console.log('   3. Há um erro no console do navegador bloqueando a renderização');
      console.log('   4. A seção está sendo renderizada mas está escondida por CSS');
    } else {
      console.log('❌ A API não está retornando dados');
      console.log('❌ O problema está NO BACKEND');
    }
    
  } catch (error) {
    console.error('❌ Erro ao testar:', error.message);
  }
  
  console.log('\n🔍 ============================================\n');
}

debugCalendar();
