// Correctif AJELI de Postiz (AGPL-3.0) : tant que l'application Pinterest est en accès Trial, Pinterest n'accepte
// les épingles que dans son bac à sable. Avec PINTEREST_SANDBOX=true et PINTEREST_SANDBOX_TOKEN, la liste des tableaux
// et la création d'épingles passent par api-sandbox.pinterest.com avec ce jeton. Sinon, code d'origine inchangé.
// Exception validée par Abderrahim le 15/12/2026, limitée au connecteur Pinterest. OAuth n'est pas touché.
// Échoue si le code attendu n'est pas trouvé exactement une fois : le correctif est alors à revoir.
const fs = require('fs');
const ACTIF = "process.env.PINTEREST_SANDBOX === 'true' && process.env.PINTEREST_SANDBOX_TOKEN";

const REMPLACEMENTS = [
  // La liste du bac à sable peut rendre des pages vides avec un « bookmark » : il faut toutes les parcourir.
  [`    async boards(accessToken) {
`, `    async boards(accessToken) {
        if (${ACTIF}) {
            const tableaux = [];
            let suite = '';
            do {
                const page = await (await fetch('https://api-sandbox.pinterest.com/v5/boards?page_size=250' +
                    (suite ? '&bookmark=' + encodeURIComponent(suite) : ''), {
                    method: 'GET',
                    headers: { Authorization: \`Bearer \${process.env.PINTEREST_SANDBOX_TOKEN}\` },
                })).json();
                tableaux.push(...(page.items || []).map((item) => ({ name: item.name, id: item.id })));
                suite = page.bookmark;
            } while (suite);
            return tableaux;
        }
`],
  [`await this.fetch('https://api.pinterest.com/v5/pins', {
            method: 'POST',
            headers: {
                Authorization: \`Bearer \${accessToken}\`,`,
   `await this.fetch(bacASable ? 'https://api-sandbox.pinterest.com/v5/pins' : 'https://api.pinterest.com/v5/pins', {
            method: 'POST',
            headers: {
                Authorization: \`Bearer \${bacASable ? process.env.PINTEREST_SANDBOX_TOKEN : accessToken}\`,`],
  [`        const mapImages = (pendingData.imagePaths || [])`,
   `        const bacASable = ${ACTIF};
        const mapImages = (pendingData.imagePaths || [])`],
];

for (const app of ['backend', 'orchestrator']) {
  const f = `/app/apps/${app}/dist/libraries/nestjs-libraries/src/integrations/social/pinterest.provider.js`;
  let code = fs.readFileSync(f, 'utf8');
  for (const [avant, apres] of REMPLACEMENTS) {
    if (code.split(avant).length !== 2) throw new Error(`code attendu introuvable ou multiple dans ${f} : ${avant.slice(0, 80)}`);
    code = code.replace(avant, () => apres);
  }
  fs.writeFileSync(f, code);
  console.log('corrigé : ' + f);
}
