# WebdriverIO

Este projeto apresenta uma estrutura de automação de testes voltada para aplicações frontend em dispositivos Android e iOS, utilizando as ferramentas WebDriverIO e Appium para garantir testes eficientes e multiplataforma.

## 👨‍💻 Autor

Diego Teixeira

## 📝 Passos Para baixar o Projeto

1. Clone do repositório:
    ```
    git clone ""
    ```

2. Entre no diretório do projeto:
    ```
    cd seu-projeto
    ```

3. Instale as dependências:
    ```
    npm install
## 📝 Dependências

- Node 20.19.0 
- npm ou yarn  
- Appium 2.17.1
- uiautomator2 2.1.5  
- xcuitest 7.28.3 

## 🏗️ Estrutura de pastas

```
📁 app                # Aplicativos .apk e .app utilizados para execução local
📁 node_modules       # Módulos Node instalados
📁 configs            # Configuração local para rodar os projetos
📁 reports            # Relatórios e prints de execução no BrowserStack
📁 screens            # PageObjects com mapeamento e ações dos elementos de tela
📁 tests              # Casos de teste automatizados
📄 .gitignore         # Arquivo para ignorar arquivos e pastas no Git
📄 .babel.config.js   # Configurações Babel para transpilação
📄 package.json       # Metadados, scripts e dependências do projeto
```

## 💻 Scripts disponíveis

```json
 "scripts": {
    "wdio_android": "npx wdio ./configs/wdio.android.conf.js",
    "wdio_ios": "npx wdio ./configs/wdio.ios.conf.js",
    "wdio_browserStack": "npx wdio ./configs/wdio.browserStack.conf.js",
    "allure:generate": "allure generate allure-results --clean -o allure-report",
    "allure:open": "allure open allure-report"
  }
```

## 🧪 Cenários de Teste

Este projeto apresenta uma estrutura de automação de testes voltada para aplicações frontend em dispositivos Android e iOS, utilizando WebDriverIO e Appium. Os testes automatizados cobrem cenários essenciais das telas "Forms", "Home" e "Login", garantindo a verificação de elementos visuais, comportamento dinâmico dos componentes, fluxos de navegação e validações de campos obrigatórios, assegurando a estabilidade e usabilidade da aplicação móvel.

## ▶️ Como executar os testes

- Android local:
  ```bash
  npx wdio ./configs/wdio.android.conf.js
  ```

- iOS local:
  ```bash
  npx wdio ./configs/wdio.ios.conf.js
  ```

- BrowserStack:
  ```bash
  npx wdio ./configs/wdio.browserStack.conf.js
  ```

## 📊 Relatórios Allure

Após a execução dos testes, para gerar e visualizar o relatório Allur:e

```bash
allure generate allure-results --clean -o allure-report && allure open
```

## 🔁 Pipeline CI/CD

Este projeto utiliza o GitHub Actions como ferramenta de integração contínua para automatizar a execução dos testes. A definição do pipeline está localizada no arquivo .github/main.yml.
