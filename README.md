# Cadastro para locação – Imobiliária

Sistema de formulário online para cadastro de locatários, substituindo o formulário em PDF.  
Stack: **Angular 17+** (frontend) e **Java 17 / Spring Boot 3** (backend).

---

## Estrutura do projeto

### Frontend (Angular)

```
src/app/
├── app.config.ts          # Providers: Router, HttpClient, Animations
├── app.routes.ts          # Rota principal: /cadastro-locacao
├── app.ts / app.html      # Layout: header + router-outlet
├── models/
│   └── cadastro.model.ts  # Interfaces (DadosPessoais, Bens, Referências, etc.)
├── services/
│   └── cadastro-api.service.ts   # POST multipart para /api/cadastro/enviar
└── pages/
    └── cadastro-locacao/
        ├── cadastro-locacao.component.*   # Página com Material Stepper
        └── components/
            ├── etapa-dados-pessoais/       # Etapa 1
            ├── etapa-info-profissionais/   # Etapa 2
            ├── etapa-bens/                 # Etapa 3
            ├── etapa-referencias/          # Etapa 4
            ├── etapa-despesas/              # Etapa 5
            └── etapa-documentos/            # Etapa 6 (upload de arquivos)
```

- **Stepper linear**: só avança se o formulário da etapa estiver válido.
- **Reactive Forms**: um `FormGroup` por etapa; validação (required, email, CPF, telefone).
- **Envio**: ao final, monta um único objeto `CadastroCompleto` + arquivos e chama `CadastroApiService.enviarCadastro()`.

### Backend (Spring Boot) – no workspace Back

O backend fica no projeto **Back/cadastro-imobiliaria** (workspace), package `com.ths.cadastro_imobiliaria`:

```
Back/cadastro-imobiliaria/
├── pom.xml
└── src/main/java/com/ths/cadastro_imobiliaria/
    ├── CadastroImobiliariaApplication.java
    ├── controller/
    │   └── CadastroController.java    # POST /api/cadastro/enviar (multipart)
    ├── service/
    │   └── CadastroService.java       # Envio por e-mail + preparado para PDF
    ├── dto/
    │   ├── CadastroRequestDto.java    # Dados do formulário (com validação)
    │   └── RespostaEnvioDto.java      # { sucesso, mensagem }
    └── config/
        └── GlobalExceptionHandler.java  # Respostas padronizadas para erros de validação
```

- **Controller**: recebe `dados` (JSON) e arquivos (documentoIdentidade, cpf, comprovanteRenda, comprovanteResidencia).
- **Service**: monta o corpo do e-mail em HTML, anexa os arquivos e envia para o endereço configurado. Estrutura pensada para futura geração de PDF.

---

## Como rodar

### 1. Backend (projeto Back/cadastro-imobiliaria no workspace)

```bash
cd Back/cadastro-imobiliaria
./mvnw spring-boot:run
```

(No Windows: `mvnw.cmd spring-boot:run`.)

A API sobe em **http://localhost:8080**.

**E-mail:** configure em `application.properties` (ou variáveis de ambiente):

- `spring.mail.username` / `spring.mail.password` – SMTP (ex.: Gmail).
- `app.email.destino` – e-mail da imobiliária que receberá os cadastros.

Se `app.email.destino` estiver vazio, o cadastro é aceito mas o e-mail não é enviado (mensagem de sucesso ainda é retornada).

### 2. Frontend

```bash
npm install
npm start
```

Acesse **http://localhost:4200**. O proxy (`proxy.conf.json`) redireciona `/api` para `http://localhost:8080`, então o formulário consegue chamar o backend.

### 3. Produção

- **Frontend**: `npm run build` → saída em `dist/`. Servir com qualquer servidor estático (Nginx, etc.).
- **Backend**: `./mvnw -DskipTests package` e rodar o JAR gerado em `target/`. Ajuste CORS ou use o mesmo domínio com reverse proxy (ex.: Nginx) para `/api`.

---

## Resumo das funcionalidades

| Etapa | Conteúdo |
|-------|----------|
| 1 | Nome, data nasc., CPF, RG, estado civil, nacionalidade, e-mail, telefone |
| 2 | Empresa, cargo, tempo de serviço, renda mensal, endereço do trabalho |
| 3 | Imóveis, veículos, outros bens (texto livre) |
| 4 | Referência bancária, referências pessoais |
| 5 | Aluguel atual, financiamentos, outras despesas (valores) |
| 6 | Upload: documento de identidade, CPF, comprovante de renda, comprovante de residência |

Validações no frontend (Reactive Forms) e no backend (Spring Validation). Envio por e-mail com anexos; estrutura pronta para evolução com geração de PDF.
