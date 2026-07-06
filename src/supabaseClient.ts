import { createClient } from '@supabase/supabase-js';

// As chaves estão hardcoded conforme instruído no manual para este ambiente específico (uso de MCP)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mcpvehza9pnli.supabase.co'; // Fallback genérico, idealmente configurado via env
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_McpvehZA9pnliFPXgaGpZQ_5nWq_Q1p';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
