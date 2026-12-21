# SPEC-002 — Diagnóstico e distribuição v0.2.0

Autorizado pelo usuário: repositório público, GitHub Project, regras de branch, Actions, releases e Pages. Essa autorização cobre esta publicação inicial; merges futuros mantêm aprovação.

R08: diagnóstico por ação explícita, detectando APIs sem solicitar permissões. R09: exportar sessão JSON com fonte, versão, condição manual e ausência explícita de CSI/postura. R10: limpar memória e impedir exportação vazia. R11: sem terceiros, analytics ou armazenamento persistente. R12: CLI nativa analisa tempos em ms; rejeita entrada inválida/negativa/não finita; resultados não são CSI. R13: gerar binários Linux, Windows e macOS, pacote web, checksums e versão em release. R14: publicação depende de testes e análise estática. R15: exportações locais não são publicadas automaticamente.

Aceitação: testes de unidade, integração CLI, navegador móvel e CodeQL; build multiplataforma e execução do smoke test em cada runner. Testes de CI não validam rádio do Moto. WebAssembly diagnosticado por compilação mínima; cálculo WASM fornecido como artefato experimental separado, sem alegar benefício de desempenho.
