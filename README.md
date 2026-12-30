# Vai Dar Bom — páginas dos bolões

Páginas dos bolões, geradas pelo **Gerador Inverso de Loteria** (aba **Bolões**).

- `index.html` — página-modelo. Aberta sem pasta, não mostra bolão nenhum.
- `<nome-concurso-xxxxxx>/index.html` — a página de **um** bolão, com os dados dele embutidos. Cada bolão tem a sua pasta, e uma página não cita a outra. O link que vai para o grupo é o da pasta.
- `<pasta-do-bolão>/comprovantes/` — fotos dos comprovantes das apostas daquele bolão.

Não edite as páginas à mão: o código de conferência deixaria de bater.

## Transparência

Cada bolão tem um **código de conferência**: uma impressão digital (SHA-256) dos jogos, enviada na mensagem. A página recalcula o código no aparelho de quem abre e mostra ✅ quando bate. O histórico de commits mostra, com data e hora, quando cada página foi publicada e alterada.

Bolão informal. Esta página não é da Caixa. Jogue por diversão.
