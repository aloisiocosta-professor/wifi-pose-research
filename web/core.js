/** Scientific diagnostic helpers: API presence never asserts physical sensing. */
export const VERSION = '0.2.0';
export const CONDITIONS = Object.freeze(['not-recorded', 'empty', 'stationary', 'moving']);
/** Inspect feature availability only; never enumerate devices or request permissions. */
export function capabilities(env) {
  const nav = env.navigator ?? {};
  return [
    ['secureContext', 'Contexto seguro', env.isSecureContext === true, 'Necessário para várias APIs; não comprova acesso físico.'],
    ['webAssembly', 'WebAssembly', typeof env.WebAssembly?.compile === 'function', 'Motor exposto; execução verificada separadamente.'],
    ['webUSB', 'WebUSB', typeof nav.usb?.requestDevice === 'function', 'Pode permitir USB externo autorizado; não o rádio Wi-Fi interno.'],
    ['webSerial', 'Web Serial', typeof nav.serial?.requestPort === 'function', 'Disponibilidade de interface serial, sem dispositivo verificado.'],
    ['networkInformation', 'Informações de rede', nav.connection != null, 'Indicadores gerais da conexão; não fornece CSI.'],
    ['webGPU', 'WebGPU', nav.gpu != null, 'Interface exposta; adaptador e capacidade de cálculo não testados.']
  ].map(([id, label, available, meaning]) => ({id, label, available, meaning, scope: 'api-presence'}));
}
/** Creates an export without browser fingerprints, network identifiers or sensor data. */
export function session(rows, condition, wasmCompiled, now = new Date()) {
  if (!CONDITIONS.includes(condition)) throw new TypeError('Condição inválida');
  if (!Array.isArray(rows) || rows.length === 0) throw new TypeError('Diagnóstico ausente');
  return {schemaVersion: 1, appVersion: VERSION, createdAt: now.toISOString(),
    source: 'browser-capability-diagnostic', mode: 'live-diagnostic',
    condition, conditionSource: 'manual', capabilities: rows.map(({id, available}) => ({id, available: available === true})),
    wasmCompiled: wasmCompiled === true, csiCollected: false, poseEstimated: false,
    limitations: ['API presence does not prove physical sensor access', 'No radio measurements collected']};
}
