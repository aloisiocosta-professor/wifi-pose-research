# Wi-Fi Pose Research

[Aplicação web](https://aloisiocosta-professor.github.io/wifi-pose-research/) · [Releases](https://github.com/aloisiocosta-professor/wifi-pose-research/releases) · [Actions](https://github.com/aloisiocosta-professor/wifi-pose-research/actions)

Estudo de viabilidade de postura humana 3D com Moto G15 e Huawei WS7001. **v0.2.0 é um diagnóstico de capacidades e uma CLI estatística. Não coleta CSI, não detecta pessoas e não reconstrói corpos.**

## Executar
Abra a aplicação HTTPS no navegador e toque em Executar diagnóstico. A exportação JSON é local, voluntária e minimizada. A disponibilidade de API não comprova acesso a sensor. Não são solicitados câmera, microfone, localização ou USB. O unkernel permanece ambiente candidato; não foi testado no Moto.

Desenvolvimento: Node.js 24, Python 3 e compilador C11. `npm ci`; `npm test`; `npm run check`; `npm run serve`. Testes de navegador: `npx playwright install chromium`; `npm run test:e2e`. Compilação nativa: [guia de release](docs/release.md).

## Pesquisa e evidências
- [Instruções para agentes](AGENTS.md)
- [Problema e perguntas](docs/research-question.md)
- [Busca bibliográfica](docs/literature-search.md)
- [Pesquisa assistida por plugins](docs/research-plugin-log.md)
- [Matriz de capacidades](docs/hardware-capabilities.md)
- [Auditoria SPEC-001](docs/specs/SPEC-001.md) e [aplicação SPEC-002](docs/specs/SPEC-002.md)
- [Protocolo EXP-001](docs/experiments/EXP-001.md)
- [Grafo de evidências](docs/evidence-graph.md)
- [Reprodutibilidade](docs/reproducibility.md), [privacidade](docs/privacy.md) e [segurança](SECURITY.md)
- [Estado do estudo](docs/status.md)

## Entrega e governança
Actions testa unidade, navegador móvel, entrada da CLI, matemática e build nativo em Linux/Windows/macOS. CodeQL analisa JavaScript e C. Jobs com permissões mínimas e ações fixadas por SHA. Pages depende do quality-gate. Release manual valida SemVer e publica binários, web, WASM, manifesto e checksums após verificações.

Main/develop devem exigir PR e quality-gate, sem force-push/deleção; verificar regras efetivamente aplicadas nos Settings. CI não demonstra funcionamento de rádio no dispositivo.

## Licença e uso de IA
Licença de distribuição a confirmar com o mantenedor; repositório público não equivale automaticamente a software de licença aberta. Não distribuímos dados de participantes nem fotos dos equipamentos. ChatGPT/Codex auxiliou documentação, código e testes; CoChat e Consensus auxiliaram busca e consulta. Nenhum dado empírico humano foi gerado por IA como se fosse real.
