import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://mcpvehza9pnli.supabase.co',
  'sb_publishable_McpvehZA9pnliFPXgaGpZQ_5nWq_Q1p'
);

async function check() {
  console.log('Verificando conexão com o Supabase...');
  
  const { data, error } = await supabase
    .from('NPS Palestrantes Reuniões Estratégicas CSC')
    .select('*')
    .limit(1);

  if (error) {
    console.error('ERRO AO ACESSAR TABELA:', JSON.stringify(error, null, 2));
  } else {
    console.log('SUCESSO! A tabela está acessível e as políticas RLS de SELECT estão funcionando.');
    if (data.length === 0) {
      console.log('Nenhuma resposta cadastrada ainda.');
    } else {
      console.log('Exemplo de dado retornado (colunas):');
      console.log(Object.keys(data[0]));
    }
  }
}

check();
