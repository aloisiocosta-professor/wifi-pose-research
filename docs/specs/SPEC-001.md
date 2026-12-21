# SPEC-001 — Auditoria de aquisição

Estado: especificado, não executado fisicamente.

Problema: determinar se o ambiente consegue receber dados pertinentes antes de desenvolver modelos.
Entradas: Moto G15, navegador/versão, Huawei WS7001, documentação autorizada, unkernel/revisão; laptop opcional.
Saída: matriz atualizada, registro de execução e decisão baseada em evidência.

## Requisitos e aceitação
- R01: identificar SO, navegador, versão do unkernel e configuração sem segredos.
- R02: registrar inicialização, erro ou incompatibilidade com mensagem exata.
- R03: distinguir rede virtual do convidado e rádio físico; listar a fonte de cada dado.
- R04: verificar APIs disponíveis; presença de API não comprova dispositivo ou transferência.
- R05: se houver dados, registrar bruto, unidade, relógio, ausências e frequência observada.
- R06: exportação deve preservar sessão e proveniência; simulado identificado explicitamente.
- R07: não solicitar root, mudar firmware ou adquirir hardware nesta etapa.

Verificação: EXP-001 no Moto. Aprovar a auditoria quando os resultados e limites estiverem registrados, inclusive se nenhum sinal adequado for acessível.
Avançar para modelo somente com aquisição pertinente demonstrada e referência de avaliação definida. Se houver apenas latência de aplicação, restringir o próximo piloto a observabilidade; não declarar equivalência a CSI ou postura 3D.
