# Grafo de dependências

```mermaid
flowchart TD
 Q["Pergunta: postura 3D"] --> H["H1: aquisição possível"]
 H --> R["R01–R07: auditoria"]
 R --> E["EXP-001 no Moto"]
 E --> D["Registro bruto e proveniência"]
 D --> A["Análise de capacidades"]
 A --> C["Conclusão limitada à configuração"]
 A --> P["Piloto de observabilidade, se viável"]
```

Bloqueador atual: C03/C07, acesso a medições pertinentes. H2/H3 ainda sem avaliação. Não há ligação sustentada entre latência de aplicação e reconstrução 3D.
