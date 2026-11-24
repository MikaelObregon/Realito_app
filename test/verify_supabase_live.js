/**
 * Verificación de solo lectura en vivo contra Supabase (Sin modificar ni sobrescribir datos)
 * Proyecto: https://zgbhnwpeiecrhcllswse.supabase.co
 */
const SUPABASE_URL = 'https://zgbhnwpeiecrhcllswse.supabase.co';
const SUPABASE_KEY = 'sb_publishable_FWGeqKTleDFvJxG-McFSUA_-J6kCBk9';

const headers = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`
};

async function verifyAllTablesReadOnly() {
  const tables = [
    'estado_sincronizado',
    'configuracion_usuario',
    'categorias',
    'gastos_fijos',
    'movimientos'
  ];

  for (const tbl of tables) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${tbl}?select=*`, {
      method: 'GET',
      headers
    });
    const rows = await res.json();
    console.log(`✔ Tabla ${tbl}: HTTP ${res.status} (${Array.isArray(rows) ? rows.length : 0} registros)`);
  }
}

verifyAllTablesReadOnly();
