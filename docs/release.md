# Compilar e distribuir

Versão 0.2.0: diagnóstico de capacidades e CLI estatística. Não contém modelo de postura.

CLI: `cmake -S . -B build`, `cmake --build build --config Release`, `ctest --test-dir build -C Release --output-on-failure`.
Uso: `wifi-pose-stats < timings.txt`; valores não negativos em milissegundos, um por linha, no máximo 100000. Saída: média e variância populacional em ms e ms². Não é coletor nem detector.

Web: `npm ci`, `npm run serve`. Servidor local vinculado a loopback. No Moto, usar Pages HTTPS. `npm test` e `npm run test:e2e` verificam software.

Release: executar workflow Release na main com tag SemVer ainda inexistente. Workflow valida formato, versão, testa e compila cada plataforma; publica tag/release somente após gates. Não sobrescreve release existente. Ativos: CLI por SO/arquitetura do runner, pacote web e módulo WASM, SHA256SUMS e manifesto de commit. Verificar arquitetura no nome e manifesto; não assumir binário Android.

Módulo stats.wasm: primitivas matemáticas compiladas de src/stats.c. Não integrado à inferência nem ao acesso a sensores. Pipeline separado de CodeQL e verificações funcionais. Distribuir não demonstra aceleração.
