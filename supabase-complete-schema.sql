-- =====================================================
-- SCHEMA COMPLETO DO SUPABASE
-- ExecutiveAI Pro - Business Management SaaS Platform
-- =====================================================
-- Execute este arquivo completo no SQL Editor do Supabase
-- para criar todas as tabelas necessárias
-- =====================================================

-- =====================================================
-- 1. WORKSPACE TABLES (Módulo Notion-style)
-- =====================================================

-- Páginas do Workspace
CREATE TABLE IF NOT EXISTS workspace_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  icon TEXT,
  parent_id UUID,
  blocks JSONB DEFAULT '[]'::jsonb,
  databases JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  tenant_id TEXT,
  client_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_workspace_pages_parent ON workspace_pages(parent_id);
CREATE INDEX IF NOT EXISTS idx_workspace_pages_client ON workspace_pages(client_id);

-- Databases do Workspace
CREATE TABLE IF NOT EXISTS workspace_databases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  properties JSONB DEFAULT '{}'::jsonb,
  items JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  tenant_id TEXT,
  client_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_workspace_databases_client ON workspace_databases(client_id);

-- Boards Kanban do Workspace
CREATE TABLE IF NOT EXISTS workspace_boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  columns JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  tenant_id TEXT,
  client_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_workspace_boards_client ON workspace_boards(client_id);

-- =====================================================
-- 2. FORMS TABLES (Plataforma de Formulários)
-- =====================================================

-- Templates de Formulários
CREATE TABLE IF NOT EXISTS forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  fields JSONB DEFAULT '[]'::jsonb,
  settings JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_forms_created ON forms(created_at DESC);

-- Submissões de Formulários
CREATE TABLE IF NOT EXISTS form_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id UUID REFERENCES forms(id) ON DELETE CASCADE,
  contact_name TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  responses JSONB DEFAULT '{}'::jsonb,
  total_score NUMERIC,
  passed BOOLEAN,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_form_submissions_form ON form_submissions(form_id);
CREATE INDEX IF NOT EXISTS idx_form_submissions_created ON form_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_submissions_phone ON form_submissions(contact_phone);

-- =====================================================
-- 3. PRODUTO TABLES (Gestão de Produtos)
-- =====================================================

-- Produtos
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image TEXT,
  barcode TEXT UNIQUE,
  reference TEXT,
  description TEXT NOT NULL,
  number TEXT,
  color TEXT,
  category TEXT,
  subcategory TEXT,
  price NUMERIC(10,2),
  stock INTEGER DEFAULT 0,
  supplier TEXT,
  weight TEXT,
  gold_plating_millesimal TEXT,
  purchase_cost NUMERIC(10,2),
  gold_plating_cost NUMERIC(10,2),
  rhodium_plating_cost NUMERIC(10,2),
  silver_plating_cost NUMERIC(10,2),
  varnish_cost NUMERIC(10,2),
  labor_cost NUMERIC(10,2),
  wholesale_price NUMERIC(10,2),
  nfe_data TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_barcode ON products(barcode);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_supplier ON products(supplier);

-- Fornecedores
CREATE TABLE IF NOT EXISTS suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  cpf_cnpj TEXT UNIQUE,
  razao_social TEXT,
  inscricao_estadual TEXT,
  referencia TEXT,
  endereco TEXT,
  numero TEXT,
  bairro TEXT,
  cidade TEXT NOT NULL,
  uf TEXT NOT NULL,
  cep TEXT,
  pais TEXT,
  nome_contato TEXT,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  telefone2 TEXT,
  whatsapp TEXT,
  observacoes TEXT
);

CREATE INDEX IF NOT EXISTS idx_suppliers_cpf_cnpj ON suppliers(cpf_cnpj);
CREATE INDEX IF NOT EXISTS idx_suppliers_nome ON suppliers(nome);

-- Revendedores
CREATE TABLE IF NOT EXISTS resellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  cpf TEXT UNIQUE,
  telefone TEXT NOT NULL,
  email TEXT NOT NULL,
  tipo TEXT NOT NULL,
  nivel TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_resellers_cpf ON resellers(cpf);
CREATE INDEX IF NOT EXISTS idx_resellers_nome ON resellers(nome);

-- Categorias de Produtos
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT UNIQUE NOT NULL,
  etiqueta TEXT,
  etiqueta_customizada TEXT,
  produtos_vinculados INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_categories_nome ON categories(nome);

-- Fila de Impressão
CREATE TABLE IF NOT EXISTS print_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product JSONB NOT NULL,
  quantity INTEGER NOT NULL,
  parcelas INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_print_queue_created ON print_queue(created_at DESC);

-- =====================================================
-- 4. BILLING TABLE (Faturamento - Upload de Arquivos)
-- =====================================================

-- Arquivos (Recibos, Notas Fiscais, etc)
CREATE TABLE IF NOT EXISTS files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_type TEXT,
  file_size BIGINT,
  upload_date TIMESTAMPTZ DEFAULT NOW(),
  category TEXT,
  tenant_id TEXT,
  client_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_files_client ON files(client_id);
CREATE INDEX IF NOT EXISTS idx_files_category ON files(category);
CREATE INDEX IF NOT EXISTS idx_files_upload_date ON files(upload_date DESC);

-- =====================================================
-- 5. DASHBOARD TABLE (Legacy - Compatibilidade)
-- =====================================================

-- Dashboard Completo V5 (Mantido para compatibilidade)
CREATE TABLE IF NOT EXISTS dashboard_completo_v5_base (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT,
  email TEXT,
  telefone TEXT,
  status TEXT,
  ultimo_contato TIMESTAMPTZ,
  valor_total NUMERIC(10,2),
  tags TEXT[],
  observacoes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_dashboard_nome ON dashboard_completo_v5_base(nome);
CREATE INDEX IF NOT EXISTS idx_dashboard_ultimo_contato ON dashboard_completo_v5_base(ultimo_contato DESC);
CREATE INDEX IF NOT EXISTS idx_dashboard_status ON dashboard_completo_v5_base(status);

-- =====================================================
-- 6. ROW LEVEL SECURITY (RLS) - OPCIONAL MAS RECOMENDADO
-- =====================================================
-- Descomente as linhas abaixo se quiser habilitar RLS
-- para maior segurança multi-tenant

/*
-- Habilitar RLS em todas as tabelas
ALTER TABLE workspace_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_databases ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE resellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE print_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE dashboard_completo_v5_base ENABLE ROW LEVEL SECURITY;

-- Exemplo de política RLS (ajuste conforme necessário)
-- Permite acesso completo usando a anon key (modo desenvolvimento)
CREATE POLICY "Allow anon access" ON workspace_pages FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON workspace_databases FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON workspace_boards FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON forms FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON form_submissions FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON products FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON suppliers FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON resellers FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON categories FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON print_queue FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON files FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON dashboard_completo_v5_base FOR ALL USING (true);
*/

-- =====================================================
-- 7. FUNÇÕES ÚTEIS
-- =====================================================

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_forms_updated_at BEFORE UPDATE ON forms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dashboard_updated_at BEFORE UPDATE ON dashboard_completo_v5_base
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- FINALIZAÇÃO
-- =====================================================

-- Verificar se todas as tabelas foram criadas
DO $$
DECLARE
  table_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO table_count
  FROM information_schema.tables
  WHERE table_schema = 'public'
  AND table_name IN (
    'workspace_pages', 'workspace_databases', 'workspace_boards',
    'forms', 'form_submissions',
    'products', 'suppliers', 'resellers', 'categories', 'print_queue',
    'files',
    'dashboard_completo_v5_base'
  );
  
  RAISE NOTICE '✅ Schema criado com sucesso! % tabelas encontradas.', table_count;
END $$;

-- =====================================================
-- RESUMO DAS TABELAS CRIADAS
-- =====================================================
/*
TOTAL: 12 tabelas

WORKSPACE (3):
  - workspace_pages
  - workspace_databases
  - workspace_boards

FORMULÁRIOS (2):
  - forms
  - form_submissions

PRODUTO (5):
  - products
  - suppliers
  - resellers
  - categories
  - print_queue

FATURAMENTO (1):
  - files

DASHBOARD (1):
  - dashboard_completo_v5_base

PRÓXIMOS PASSOS:
1. Execute este arquivo completo no SQL Editor do Supabase
2. Verifique se as 12 tabelas foram criadas no Table Editor
3. Configure as credenciais na aplicação (/configuracoes)
4. Teste a conexão usando o botão "Testar Conexão"
5. Comece a usar cada módulo!

DOCUMENTAÇÃO COMPLETA:
Consulte o arquivo SUPABASE_TABLES_MAPPING.md para detalhes
sobre campos, endpoints e uso de cada tabela.
*/
