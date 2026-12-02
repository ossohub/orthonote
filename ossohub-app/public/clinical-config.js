/* Ligada enquanto o script de servidor ainda não migrou as salas.
   Depois do --apply, mude para false e faça o deploy antes (ou junto)
   de publicar firestore.rules. Ver docs/migracao-salas-firestore.md. */
var OSSOHUB_LEGACY_BROWSER_MIGRATION = true;
