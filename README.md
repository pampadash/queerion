# QUEERION — BRIEFINGS

Prévia 0.6.0 · Desenvolvimento independente do CLAUSARIS.
Slogan oficial: “Toda ideia começa com a pergunta certa!”. Símbolo oficial fornecido pelo responsável em 07/12/2026, preservado byte a byte em public/queerion.svg.

## Instalação local
Node.js 24+, PowerShell:
```powershell
npm install --no-audit --no-fund
npm run validate
npm run dev
```
Abra o endereço mostrado pelo Vite, normalmente http://127.0.0.1:5173/. Use a mesma origem nos retornos. Não exponha o servidor na rede.

## Fluxo
1. Profissional: Criar → escolher modelo ou editar perguntas → Registrar e exportar formulário. Enviar o PDF original importável (0.4.0+) ou JSON do formulário.
2. Cliente: Responder → escolher PDF original ou JSON recebido → responder em partes de cinco perguntas → conferir → baixar PDF/JSON ou enviar pelo Gmail, se configurado.
3. Profissional: Briefings → Importar respostas. O formulário exato precisa estar ativo. A comparação SHA-256 vincula as respostas ao conteúdo do formulário, não autentica o remetente nem comprova envio.
4. Salvar persiste rascunho e espaço de trabalho; registrar/importar/arquivar/restaurar persistem alterações. Respostas em preenchimento ficam em memória: exporte antes de fechar. Backup inclui todo o espaço e deve permanecer privado.

## Escopo da prévia
Oito modelos, 64 perguntas de biblioteca com orientação e quatro tipos de resposta; cada modelo inclui oito perguntas. Busca e filtro por categoria, progresso do preenchimento, busca de histórico e cópia independente do formulário. PDF A4 de formulário (leitura/impressão, não PDF preenchível) e de respostas. Envio opcional pela Gmail API com autorização OAuth, PDF e JSON anexados; WhatsApp com mensagem genérica e anexo manual. Histórico e lixeira, backups IndexedDB. Limites mantidos: 10 formulários ativos, 10 arquivados, 60 perguntas por formulário, 10 respostas por formulário, 100 respostas totais, 4 MiB por arquivo/espaço. Sem servidor próprio ou cadastro obrigatório; integração Gmail depende de configuração e consentimento. Esquemas v1 preservados.

## Validação e pendências
Versão 0.2.0: 14/14 testes, build e estética aprovados pelo responsável. Versão 0.3.0: testes do núcleo e regressões, compilação TypeScript estrita do núcleo, renderização de três PDFs sintéticos usando o runtime pdfmake 0.3.15 da distribuição anteriormente validada, em ambiente isolado. Execute `npm run validate:full` no Windows para rodar testes, build e gerar PDFs de exemplo em `test-results/pdfs`. Preservar lockfile local; sincronizar versão antes da CI. Sem novas dependências. Slogan definitivo aprovado. Ainda não é produção, indexação bloqueada. Próximas etapas: revisão final de PDF/fluxo e limites, inventário de licenças, documentos jurídicos, SEO definitivo, GitHub/CI, release e hospedagem condicionada a custo zero e proteção de dados. Nenhuma hospedagem criada.

## Versão 0.4.0

Fluxo guiado e responsivo, importação de PDFs originais exportados pelo QUEERION (até 12 MiB, dados incorporados até 4 MiB). A importação verifica a estrutura e o hash do pacote, não a aparência do PDF nem a autoria; o PDF não é preenchível em leitor externo. PDF antigo, regravado ou de terceiro pode exigir JSON. Gmail opcional: veja [configuração OAuth](docs/GMAIL.md). A biblioteca externa do Google é carregada após ativação voluntária e executa na mesma origem; a aplicação envia o destinatário, mensagem e anexos ao confirmar. Token apenas em memória. Nenhum envio real foi homologado. Sem novas dependências npm. 26 testes aprovados no Node 22, tsc estrito do núcleo e três PDFs gerados/reimportados pelo motor real em reprodução isolada; build integral e interface no Windows pendentes. Chromium bloqueou a navegação de origem e a reprodução isolada não concluiu nesta rodada.

## Versão 0.5.0
Correção do corpo do Gmail nos modos manual e API; assunto e texto genérico no link manual, mensagem completa editável/copiar com título e referência, MIME UTF-8 inline com CRLF, bloqueio de texto vazio. Minutas de termos, privacidade e armazenamento acessíveis pelo rodapé. SEO de prévia (noindex, robots, sitemap vazio, llms e imagem OG candidata). Execute `npm run validate:full` e `npm run check:licenses`; o inventário usa lockfile e compara fontes Roboto e avisos suplementares de pacotes por hash. Se houver pendências, enviar as linhas do terminal. Não publicar enquanto responsável/contatos, origem, hospedagem, configuração OAuth, política de dados e licenças estiverem pendentes. 31 testes Node, compilação estrita do núcleo, interpretação MIME independente e checagem de SEO em fixture aprovadas. Build integral, inventário real e envio Gmail real ainda não conferidos nesta rodada.

## Versão 0.6.0

Envio de formulário: Gmail solicita e-mail do cliente; WhatsApp solicita número com DDD ou DDI. Respostas têm destino institucional fixo de Amarath Pampadash, visível antes do envio. Contatos informados não entram no backup, PDF ou JSON. Gmail API envia corpo e anexos após OAuth e confirmação; modo manual abre composição endereçada. WhatsApp abre conversa endereçada e mensagem genérica; o usuário anexa e envia. O formulário é registrado ao preparar o compartilhamento, mesmo se o envio for cancelado.

CI manual preparada, sem deploy, e revisão preliminar de documentos institucionais atualizada. Execute `npm run validate:full` (inclui licenças). O lockfile permanece no computador do responsável, sem alteração de dependências; é necessário atualizar a versão nele. Origem, provedor, ativação OAuth e publicação dependem de aprovação e validação reais.

## Candidato 1.0.0 (RC1)

A versão 0.6.0 foi aprovada pelo responsável no Windows (37/37, três PDFs, build e inventário sem pendências). Este candidato mantém a interface aprovada e acrescenta o gate de produção, SEO definitivo condicionado à URL real, 404, CSP por modo Gmail e quatro testes adicionais (41/41 no núcleo em Node 22.16). Não há novas dependências. Consulte `docs/PUBLICACAO.md` e `docs/GMAIL.md` antes de publicar. O build padrão continua bloqueando indexação; `npm run build:release` exige configuração local e evidências de lançamento. A automação Gmail pública continua pendente de OAuth e homologação; modo manual é alternativa, não aprovação presumida. Nenhum repositório/hospedagem criado neste pacote.
