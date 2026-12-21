import {capabilities, session} from './core.js';
const $ = (id) => document.getElementById(id);
let rows = []; let wasmCompiled = false;
$('diagnose').addEventListener('click', async () => {
  $('diagnose').disabled = true;
  try {
    rows = capabilities(globalThis);
    wasmCompiled = false;
    if (globalThis.WebAssembly) {
      try { await WebAssembly.compile(new Uint8Array([0,97,115,109,1,0,0,0])); wasmCompiled = true; } catch { /* Capability may be blocked by browser policy. */ }
    }
    const body = $('capabilities'); body.replaceChildren();
    for (const row of rows) {
      const tr = document.createElement('tr');
      for (const value of [row.label, row.available ? 'API disponível' : 'API indisponível', row.meaning]) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td);
      }
      body.append(tr);
    }
    $('status').textContent = `Diagnóstico concluído. Compilação WebAssembly: ${wasmCompiled ? 'verificada' : 'não verificada'}. CSI não coletado.`;
    $('export').disabled = false;
  } catch { $('status').textContent = 'Não foi possível concluir. Nenhum resultado físico foi inferido.'; }
  finally { $('diagnose').disabled = false; }
});
$('export').addEventListener('click', () => {
  if (!rows.length) return;
  const report = session(rows, $('condition').value, wasmCompiled);
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], {type: 'application/json'}));
  const a = document.createElement('a'); a.href = url; a.download = 'wifi-pose-session.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $('download-status').textContent = 'Download solicitado. Revise o JSON antes de compartilhar.';
});
$('clear').addEventListener('click', () => {
  rows = []; wasmCompiled = false; $('export').disabled = true; $('condition').value = 'not-recorded';
  $('capabilities').replaceChildren(); $('status').textContent = 'Sessão limpa. Pronto para começar.'; $('download-status').textContent = '';
});
