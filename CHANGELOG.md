# 0.6.0 — 07/12/2026

- Destinatário fixo de respostas e campos de contato por canal para enviar formulários.
- Gmail manual e API endereçados; conversa WhatsApp direcionada, com validação DDD/DDI, sem envio automático.
- Registro do formulário antes de compartilhar, downloads dentro dos modais, documentos institucionais revisados e CI manual preparada.
- Sem dependências novas, alterações de esquema de dados ou de identidade visual.

# 0.5.0 — 07/12/2026

- Corrige assunto/corpo do modo Gmail manual e mensagem MIME automática.
- Inclui informações de briefing em mensagem editável, sem dados particulares na URL.
- Adiciona minutas jurídicas e links institucionais, SEO de prévia e inventário de licenças.
- 31 testes do núcleo e regressões; leitor MIME independente confirmou texto e dois anexos.
- Sem mudanças de dependências, identidade, hero ou formatos de dados.

## 0.4.0 — 07/12/2026

- Slogan oficial com exclamação.
- Fluxo do cliente em etapas, paginação de cinco perguntas e revisão explícita; layout e espaçamentos responsivos.
- PDFs portáteis com envelope de dados verificável e importação em formulário/respostas. Corrigida mutação de opções pelo pdfmake.
- Gmail API opcional com OAuth de envio, confirmação explícita, PDF e JSON anexados; fallback manual.
- Seis testes adicionais, sem novas dependências.

# Histórico de alterações

## 0.2.0 — 07/12/2026
- Símbolo oficial em hero, navegação e rodapé; favicon derivado com adaptação ao tema do navegador.
- Camadas de mapa de ideias, formulário e síntese de respostas; trajetória, tempos e funcionalidades preservados.
- Build 0.1.0 e 12 testes confirmados pelo responsável.

## 0.1.0 — 07/12/2026
- Estrutura inicial de criação e resposta de briefings, com quatro modelos e quatro tipos de resposta.
- Formulários e respostas portáteis, validação SHA-256, armazenamento local, histórico, backup e lixeira.
- Interface V11 adaptada, tema, movimento reduzido, modais e notificação.
- PDF preliminar, testes de núcleo e documentação de continuidade. Prévia não indexável.

## 0.3.0 — 2026-12-07
- Oito modelos e 64 perguntas com sugestões, tipos e opções próprias; busca e filtro de categorias.
- Progresso de preenchimento, pesquisa de registros, edição de cópia com novo ID; proteção do limite da lixeira.
- PDF A4 de formulário ou respostas com cabeçalho, paginação, identificação por hash e distinção de finalidade; mensagens de compartilhamento voluntário por e-mail e WhatsApp, sem dados pessoais nos links e sem envio automático.
- Esquemas existentes mantidos; símbolo e hero aprovados preservados. Testes adicionais de catálogo, compatibilidade, PDF e compartilhamento. Sem novas dependências.

## 1.0.0 — candidato RC1 (07/12/2026, não publicado)

- Preserva identidade, funcionalidades, formatos e dependências homologados em 0.6.0.
- Prepara SEO definitivo, vigência institucional, CSP específico por modalidade de Gmail e 404 não indexável.
- Adiciona configuração local e gate de produção, sem deploy automático.
- Bloqueia OAuth público sem evidências de verificação e teste real; modo manual não incorpora ID de teste.
- Adiciona quatro testes de publicação; 41 testes aprovados em Node 22.16. Build integral e CI pendentes.
