// Contrôle du correctif Pinterest, joué à la construction de l'image : sans réseau, fetch remplacé.
const assert = require('assert');
require('/app/node_modules/reflect-metadata');

(async () => {
  for (const app of ['backend', 'orchestrator']) {
    const { PinterestProvider } = require(`/app/apps/${app}/dist/libraries/nestjs-libraries/src/integrations/social/pinterest.provider.js`);
    const p = new PinterestProvider();
    const appels = [];
    const faux = (pages) => async (url, o) => {
      appels.push([url, o.headers.Authorization]);
      return { json: async () => pages.shift() };
    };
    const essai = async (env, pages) => {
      delete process.env.PINTEREST_SANDBOX; delete process.env.PINTEREST_SANDBOX_TOKEN;
      Object.assign(process.env, env);
      appels.length = 0;
      global.fetch = faux(pages);
      const tableaux = await p.boards('PROD');
      p.fetch = faux([{ id: '9' }]);
      const r = await p.finalizePost('PROD', { attempting: true, confirmed: true, settings: { board: '1' }, imagePaths: ['x.png'] });
      return [tableaux, r.postId, appels.map((a) => a.join(' '))];
    };
    const PROD = ['https://api.pinterest.com/v5/boards?page_size=250 Bearer PROD', 'https://api.pinterest.com/v5/pins Bearer PROD'];
    const t = { id: '1', name: 'T' };
    for (const env of [{}, { PINTEREST_SANDBOX: 'false', PINTEREST_SANDBOX_TOKEN: 'SB' }, { PINTEREST_SANDBOX: 'true' }])
      assert.deepStrictEqual(await essai(env, [{ items: [t], bookmark: 'b' }]), [[{ name: 'T', id: '1' }], '9', PROD]);
    const S = 'https://api-sandbox.pinterest.com/v5';
    assert.deepStrictEqual(await essai({ PINTEREST_SANDBOX: 'true', PINTEREST_SANDBOX_TOKEN: 'SB' }, [{ items: [], bookmark: 'b=' }, { items: [t], bookmark: null }]),
      [[{ name: 'T', id: '1' }], '9', [`${S}/boards?page_size=250 Bearer SB`, `${S}/boards?page_size=250&bookmark=b%3D Bearer SB`, `${S}/pins Bearer SB`]]);
    console.log('contrôlé : ' + app);
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
