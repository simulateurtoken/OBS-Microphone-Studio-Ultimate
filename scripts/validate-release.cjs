const cfg=require('../release-config.json'),pkg=require('../package.json');
const {validConfig}=require('../updates.cjs');
if(!validConfig(cfg)||!cfg.publisherName.includes('CN=')||!/^\d+\.\d+\.\d+$/.test(pkg.version)||process.env.EXPECTED_REPOSITORY!==cfg.owner+'/'+cfg.repo){
 console.error('Publication refusée : renseignez le dépôt exact, le sujet complet du certificat et une version stable.');process.exit(1);
}
