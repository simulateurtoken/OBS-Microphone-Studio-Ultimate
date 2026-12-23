# Inventaire des licences npm — 23 décembre 2026

Instantané de `package-lock.json` (blob `c78af63544b868e2ba1a663ad3b029f1c2146805`, commit source `28cf7e084ef6b6cdff6e7a9805e3800034221151`), version du projet 2.0.0-beta.2. Les données proviennent des métadonnées déclarées dans le verrou, et non d'une inspection des archives installées.

- 288 entrées de paquets hors racine, dont 23 non marquées `dev` et 265 marquées `dev`. Une entrée n'est pas nécessairement un paquet unique : plusieurs versions peuvent coexister.
- Aucune entrée sans déclaration de licence.
- La catégorie « Production » correspond à l'absence du drapeau `dev: true`, pas à une preuve d'inclusion dans le binaire. Electron (dépendance de développement pour npm) fournit notamment un runtime redistribué.

## Synthèse

| Expression de licence déclarée | Production | Développement |
| --- | ---: | ---: |
| (MIT OR CC0-1.0) | 1 | 1 |
| (WTFPL OR MIT) | 0 | 1 |
| 0BSD | 0 | 1 |
| Apache-2.0 | 0 | 6 |
| BlueOak-1.0.0 | 2 | 6 |
| BSD-2-Clause | 0 | 5 |
| BSD-3-Clause | 0 | 9 |
| ISC | 2 | 30 |
| MIT | 17 | 204 |
| Python-2.0 | 1 | 0 |
| WTFPL | 0 | 1 |
| WTFPL OR ISC | 0 | 1 |

Les expressions de production observées disposent d'une option approuvée par l'OSI (MIT, ISC, BlueOak-1.0.0, Python-2.0 ; option MIT pour type-fest). Vérifier le texte réellement fourni et conserver ses avis. Consulter la [liste OSI](https://opensource.org/licenses), la [licence Python 2.0](https://opensource.org/license/Python-2.0) et la [licence Blue Oak](https://opensource.org/license/BlueOak-1.0.0).

### Cas à examiner

- `sanitize-filename@1.6.5` : WTFPL OR ISC — examiner et documenter l'option ISC.
- `truncate-utf8-bytes@1.0.2` : WTFPL seule — vérifier l'absence dans le produit distribué ; si elle est incluse, trouver une alternative appropriée ou demander une clarification à SignPath.
- `utf8-byte-length@1.0.5` : WTFPL OR MIT — examiner et documenter l'option MIT.
- `type-fest` : MIT OR CC0-1.0 — vérifier l'option MIT et les notices correspondantes.

Les trois entrées WTFPL ci-dessus sont marquées développement. Ne pas supprimer ou remplacer de dépendance sans vérifier l'impact sur la compilation. Une expression alternative avec OR n'est pas une obligation de double licence commerciale.

## Éléments hors inventaire npm

- Electron/Chromium et leurs composants natifs : conserver les notices Electron et Chromium, vérifier les licences effectivement livrées.
- NSIS, désinstallateur et autres outils/binaires redistribués : identifier leurs versions, droits et périmètre de signature.
- Images/icônes, sons et plugin Stream Deck : confirmer la provenance et les droits des ressources originales et des éventuels composants tiers.
- VB-CABLE et autres périphériques virtuels : le projet les décrit comme installés séparément ; vérifier qu'aucun pilote ou installateur tiers non autorisé n'est intégré.
- Vérifier les mentions de marques et l'absence d'affiliation revendiquée à OBS Project ou Elgato.

## Contrôle avant diffusion

- Comparer ce relevé au verrou de la version candidate et produire un SBOM de la version concernée.
- Inspecter `win-unpacked`, `app.asar` et le contenu réel de l'installateur, y compris les DLL et le désinstallateur.
- Vérifier les fichiers de licence, les mentions légales et leur présence dans les artefacts distribués.
- Consigner les exceptions et demander une clarification si un composant livré n'est pas couvert par une licence approuvée.
- Faire valider les droits et les licences par le mainteneur responsable. Cet inventaire n'est ni un avis juridique, ni une approbation de SignPath, ni un audit de sécurité.

## Inventaire complet

| Chemin npm | Version | Catégorie npm | Licence déclarée |
| --- | --- | --- | --- |
| node_modules/@electron-internal/extract-zip | 1.0.11 | Développement | MIT |
| node_modules/@electron/asar | 3.4.1 | Développement | MIT |
| node_modules/@electron/asar/node_modules/balanced-match | 1.0.2 | Développement | MIT |
| node_modules/@electron/asar/node_modules/brace-expansion | 1.1.22 | Développement | MIT |
| node_modules/@electron/asar/node_modules/minimatch | 3.1.5 | Développement | ISC |
| node_modules/@electron/fuses | 1.8.0 | Développement | MIT |
| node_modules/@electron/fuses/node_modules/fs-extra | 9.1.0 | Développement | MIT |
| node_modules/@electron/get | 5.1.1 | Développement | MIT |
| node_modules/@electron/notarize | 2.5.0 | Développement | MIT |
| node_modules/@electron/notarize/node_modules/fs-extra | 9.1.0 | Développement | MIT |
| node_modules/@electron/osx-sign | 1.3.3 | Développement | BSD-2-Clause |
| node_modules/@electron/osx-sign/node_modules/isbinaryfile | 4.0.10 | Développement | MIT |
| node_modules/@electron/rebuild | 4.2.1 | Développement | MIT |
| node_modules/@electron/universal | 2.0.3 | Développement | MIT |
| node_modules/@electron/universal/node_modules/balanced-match | 1.0.2 | Développement | MIT |
| node_modules/@electron/universal/node_modules/brace-expansion | 2.1.8 | Développement | MIT |
| node_modules/@electron/universal/node_modules/fs-extra | 11.4.1 | Développement | MIT |
| node_modules/@electron/universal/node_modules/minimatch | 9.0.9 | Développement | ISC |
| node_modules/@electron/windows-sign | 1.2.2 | Développement | BSD-2-Clause |
| node_modules/@electron/windows-sign/node_modules/fs-extra | 11.4.1 | Développement | MIT |
| node_modules/@isaacs/nonrecursive-glob-match | 1.1.9 | Développement | BlueOak-1.0.0 |
| node_modules/@malept/cross-spawn-promise | 2.0.0 | Développement | Apache-2.0 |
| node_modules/@malept/flatpak-bundler | 0.4.0 | Développement | MIT |
| node_modules/@malept/flatpak-bundler/node_modules/fs-extra | 9.1.0 | Développement | MIT |
| node_modules/@msgpack/msgpack | 2.8.0 | Production | ISC |
| node_modules/@noble/hashes | 1.8.2 | Développement | MIT |
| node_modules/@peculiar/asn1-schema | 2.11.1 | Développement | MIT |
| node_modules/@peculiar/json-schema | 1.1.12 | Développement | MIT |
| node_modules/@peculiar/utils | 2.0.3 | Développement | MIT |
| node_modules/@peculiar/webcrypto | 1.7.2 | Développement | MIT |
| node_modules/@sindresorhus/is | 4.6.0 | Développement | MIT |
| node_modules/@szmarczak/http-timer | 4.0.6 | Développement | MIT |
| node_modules/@types/cacheable-request | 6.0.3 | Développement | MIT |
| node_modules/@types/debug | 4.1.13 | Développement | MIT |
| node_modules/@types/fs-extra | 9.0.13 | Développement | MIT |
| node_modules/@types/http-cache-semantics | 4.2.0 | Développement | MIT |
| node_modules/@types/keyv | 3.1.4 | Développement | MIT |
| node_modules/@types/ms | 2.1.0 | Développement | MIT |
| node_modules/@types/node | 24.19.5 | Développement | MIT |
| node_modules/@types/responselike | 1.0.3 | Développement | MIT |
| node_modules/@xmldom/xmldom | 0.9.12 | Développement | MIT |
| node_modules/abbrev | 4.0.0 | Développement | ISC |
| node_modules/agent-base | 7.1.4 | Développement | MIT |
| node_modules/ajv | 8.20.0 | Développement | MIT |
| node_modules/ansi-regex | 5.0.1 | Développement | MIT |
| node_modules/ansi-styles | 4.3.0 | Développement | MIT |
| node_modules/app-builder-lib | 26.18.0 | Développement | MIT |
| node_modules/app-builder-lib/node_modules/@electron/get | 3.1.0 | Développement | MIT |
| node_modules/app-builder-lib/node_modules/@electron/get/node_modules/fs-extra | 8.1.0 | Développement | MIT |
| node_modules/app-builder-lib/node_modules/ci-info | 4.3.1 | Développement | MIT |
| node_modules/app-builder-lib/node_modules/env-paths | 2.2.1 | Développement | MIT |
| node_modules/app-builder-lib/node_modules/jsonfile | 4.0.0 | Développement | MIT |
| node_modules/app-builder-lib/node_modules/tar | 8.1.10 | Développement | BlueOak-1.0.0 |
| node_modules/app-builder-lib/node_modules/universalify | 0.1.2 | Développement | MIT |
| node_modules/argparse | 2.0.1 | Production | Python-2.0 |
| node_modules/asn1js | 3.1.0 | Développement | BSD-3-Clause |
| node_modules/async | 3.2.6 | Développement | MIT |
| node_modules/async-exit-hook | 2.0.1 | Développement | MIT |
| node_modules/asynckit | 0.4.0 | Développement | MIT |
| node_modules/at-least-node | 1.0.0 | Développement | ISC |
| node_modules/aws4 | 1.13.2 | Développement | MIT |
| node_modules/balanced-match | 4.0.4 | Développement | MIT |
| node_modules/bluebird | 3.7.2 | Développement | MIT |
| node_modules/boolean | 3.2.0 | Développement | MIT |
| node_modules/brace-expansion | 5.1.6 | Développement | MIT |
| node_modules/buffer-from | 1.1.2 | Développement | MIT |
| node_modules/builder-util | 26.16.0 | Développement | MIT |
| node_modules/builder-util-runtime | 9.7.0 | Production | MIT |
| node_modules/bytestreamjs | 2.0.1 | Développement | BSD-3-Clause |
| node_modules/cacheable-lookup | 5.0.4 | Développement | MIT |
| node_modules/cacheable-request | 7.0.4 | Développement | MIT |
| node_modules/call-bind-apply-helpers | 1.0.2 | Développement | MIT |
| node_modules/chalk | 4.1.2 | Développement | MIT |
| node_modules/chromium-pickle-js | 0.2.0 | Développement | MIT |
| node_modules/ci-info | 4.5.0 | Développement | MIT |
| node_modules/cliui | 8.0.1 | Développement | ISC |
| node_modules/clone-response | 1.0.3 | Développement | MIT |
| node_modules/color-convert | 2.0.1 | Développement | MIT |
| node_modules/color-name | 1.1.4 | Développement | MIT |
| node_modules/combined-stream | 1.0.8 | Développement | MIT |
| node_modules/commander | 5.1.0 | Développement | MIT |
| node_modules/compare-version | 0.1.2 | Développement | MIT |
| node_modules/concat-map | 0.0.1 | Développement | MIT |
| node_modules/core-util-is | 1.0.3 | Développement | MIT |
| node_modules/cross-dirname | 0.1.0 | Développement | MIT |
| node_modules/cross-spawn | 7.1.2 | Développement | MIT |
| node_modules/cross-spawn/node_modules/isexe | 2.0.0 | Développement | ISC |
| node_modules/cross-spawn/node_modules/which | 2.0.2 | Développement | ISC |
| node_modules/crypto-js | 4.2.0 | Production | MIT |
| node_modules/debug | 4.4.3 | Production | MIT |
| node_modules/decompress-response | 6.0.0 | Développement | MIT |
| node_modules/decompress-response/node_modules/mimic-response | 3.1.0 | Développement | MIT |
| node_modules/defer-to-connect | 2.0.1 | Développement | MIT |
| node_modules/define-data-property | 1.1.4 | Développement | MIT |
| node_modules/define-properties | 1.2.1 | Développement | MIT |
| node_modules/delayed-stream | 1.0.0 | Développement | MIT |
| node_modules/detect-node | 2.1.0 | Développement | MIT |
| node_modules/dir-compare | 4.2.0 | Développement | MIT |
| node_modules/dir-compare/node_modules/balanced-match | 1.0.2 | Développement | MIT |
| node_modules/dir-compare/node_modules/brace-expansion | 1.1.22 | Développement | MIT |
| node_modules/dir-compare/node_modules/minimatch | 3.1.5 | Développement | ISC |
| node_modules/dmg-builder | 26.18.0 | Développement | MIT |
| node_modules/dotenv | 16.6.1 | Développement | BSD-2-Clause |
| node_modules/dotenv-expand | 11.0.7 | Développement | BSD-2-Clause |
| node_modules/dunder-proto | 1.0.1 | Développement | MIT |
| node_modules/duplexer2 | 0.1.4 | Développement | BSD-3-Clause |
| node_modules/ejs | 3.1.10 | Développement | Apache-2.0 |
| node_modules/electron | 45.8.2 | Développement | MIT |
| node_modules/electron-builder | 26.18.0 | Développement | MIT |
| node_modules/electron-builder-squirrel-windows | 26.18.0 | Développement | MIT |
| node_modules/electron-publish | 26.18.0 | Développement | MIT |
| node_modules/electron-updater | 6.8.11 | Production | MIT |
| node_modules/electron-winstaller | 5.4.0 | Développement | MIT |
| node_modules/electron-winstaller/node_modules/fs-extra | 7.0.1 | Développement | MIT |
| node_modules/electron-winstaller/node_modules/jsonfile | 4.0.0 | Développement | MIT |
| node_modules/electron-winstaller/node_modules/universalify | 0.1.2 | Développement | MIT |
| node_modules/emoji-regex | 8.0.0 | Développement | MIT |
| node_modules/end-of-stream | 1.4.5 | Développement | MIT |
| node_modules/env-paths | 3.0.0 | Développement | MIT |
| node_modules/err-code | 2.0.3 | Développement | MIT |
| node_modules/es-define-property | 1.0.1 | Développement | MIT |
| node_modules/es-errors | 1.3.0 | Développement | MIT |
| node_modules/es-object-atoms | 1.1.2 | Développement | MIT |
| node_modules/es-set-tostringtag | 2.1.0 | Développement | MIT |
| node_modules/es6-error | 4.1.1 | Développement | MIT |
| node_modules/escalade | 3.2.0 | Développement | MIT |
| node_modules/escape-string-regexp | 4.0.0 | Développement | MIT |
| node_modules/eventemitter3 | 5.0.4 | Production | MIT |
| node_modules/exponential-backoff | 3.1.3 | Développement | Apache-2.0 |
| node_modules/fast-deep-equal | 3.1.3 | Développement | MIT |
| node_modules/fast-uri | 3.1.9 | Développement | BSD-3-Clause |
| node_modules/fdir | 6.5.0 | Développement | MIT |
| node_modules/filelist | 1.0.6 | Développement | Apache-2.0 |
| node_modules/filelist/node_modules/balanced-match | 1.0.2 | Développement | MIT |
| node_modules/filelist/node_modules/brace-expansion | 2.1.8 | Développement | MIT |
| node_modules/filelist/node_modules/minimatch | 5.1.9 | Développement | ISC |
| node_modules/form-data | 4.0.7 | Développement | MIT |
| node_modules/fs-extra | 10.1.0 | Production | MIT |
| node_modules/fs.realpath | 1.0.0 | Développement | ISC |
| node_modules/function-bind | 1.1.2 | Développement | MIT |
| node_modules/get-caller-file | 2.0.5 | Développement | ISC |
| node_modules/get-intrinsic | 1.3.0 | Développement | MIT |
| node_modules/get-proto | 1.0.1 | Développement | MIT |
| node_modules/get-stream | 5.2.0 | Développement | MIT |
| node_modules/glob | 7.2.3 | Développement | ISC |
| node_modules/glob/node_modules/balanced-match | 1.0.2 | Développement | MIT |
| node_modules/glob/node_modules/brace-expansion | 1.1.22 | Développement | MIT |
| node_modules/glob/node_modules/minimatch | 3.1.5 | Développement | ISC |
| node_modules/global-agent | 3.0.0 | Développement | BSD-3-Clause |
| node_modules/globalthis | 1.0.4 | Développement | MIT |
| node_modules/gopd | 1.2.0 | Développement | MIT |
| node_modules/got | 11.8.6 | Développement | MIT |
| node_modules/graceful-fs | 4.2.12 | Production | BlueOak-1.0.0 |
| node_modules/has-flag | 4.0.0 | Développement | MIT |
| node_modules/has-property-descriptors | 1.0.2 | Développement | MIT |
| node_modules/has-symbols | 1.1.0 | Développement | MIT |
| node_modules/has-tostringtag | 1.0.2 | Développement | MIT |
| node_modules/hasown | 2.0.4 | Développement | MIT |
| node_modules/hosted-git-info | 4.1.0 | Développement | ISC |
| node_modules/http-cache-semantics | 4.3.0 | Développement | BSD-2-Clause |
| node_modules/http-proxy-agent | 7.0.2 | Développement | MIT |
| node_modules/http2-wrapper | 1.0.3 | Développement | MIT |
| node_modules/https-proxy-agent | 7.0.6 | Développement | MIT |
| node_modules/inflight | 1.0.6 | Développement | ISC |
| node_modules/inherits | 2.0.4 | Développement | ISC |
| node_modules/is-fullwidth-code-point | 3.0.0 | Développement | MIT |
| node_modules/isarray | 1.0.0 | Développement | MIT |
| node_modules/isbinaryfile | 5.0.7 | Développement | MIT |
| node_modules/isexe | 3.1.5 | Développement | BlueOak-1.0.0 |
| node_modules/isomorphic-ws | 5.0.0 | Production | MIT |
| node_modules/jake | 10.9.4 | Développement | Apache-2.0 |
| node_modules/jiti | 2.7.0 | Développement | MIT |
| node_modules/js-yaml | 4.3.3 | Production | MIT |
| node_modules/json-buffer | 3.0.1 | Développement | MIT |
| node_modules/json-schema-traverse | 1.0.0 | Développement | MIT |
| node_modules/json-stringify-safe | 5.0.1 | Développement | ISC |
| node_modules/json5 | 2.2.3 | Développement | MIT |
| node_modules/jsonfile | 6.2.1 | Production | MIT |
| node_modules/keyv | 4.5.4 | Développement | MIT |
| node_modules/lazy-val | 1.0.5 | Production | MIT |
| node_modules/lodash | 4.18.1 | Développement | MIT |
| node_modules/lodash.escaperegexp | 4.1.2 | Production | MIT |
| node_modules/lodash.isequal | 4.5.0 | Production | MIT |
| node_modules/lowercase-keys | 2.0.0 | Développement | MIT |
| node_modules/lru-cache | 6.0.0 | Développement | ISC |
| node_modules/matcher | 3.0.0 | Développement | MIT |
| node_modules/math-intrinsics | 1.1.0 | Développement | MIT |
| node_modules/mime | 2.6.0 | Développement | MIT |
| node_modules/mime-db | 1.52.0 | Développement | MIT |
| node_modules/mime-types | 2.1.35 | Développement | MIT |
| node_modules/mimic-response | 1.0.1 | Développement | MIT |
| node_modules/minimatch | 11.0.19 | Développement | BlueOak-1.0.0 |
| node_modules/minimist | 1.2.8 | Développement | MIT |
| node_modules/mkdirp | 0.5.6 | Développement | MIT |
| node_modules/ms | 2.1.3 | Production | MIT |
| node_modules/node-abi | 4.45.0 | Développement | MIT |
| node_modules/node-api-version | 0.2.1 | Développement | MIT |
| node_modules/node-gyp | 12.4.0 | Développement | MIT |
| node_modules/node-gyp/node_modules/env-paths | 2.2.1 | Développement | MIT |
| node_modules/node-gyp/node_modules/isexe | 4.0.0 | Développement | BlueOak-1.0.0 |
| node_modules/node-gyp/node_modules/tar | 8.1.10 | Développement | BlueOak-1.0.0 |
| node_modules/node-gyp/node_modules/undici | 6.29.2 | Développement | MIT |
| node_modules/node-gyp/node_modules/which | 6.0.1 | Développement | ISC |
| node_modules/node-int64 | 0.4.0 | Développement | MIT |
| node_modules/nopt | 9.0.0 | Développement | ISC |
| node_modules/normalize-url | 6.1.0 | Développement | MIT |
| node_modules/object-keys | 1.1.1 | Développement | MIT |
| node_modules/obs-websocket-js | 5.0.8 | Production | MIT |
| node_modules/once | 1.4.0 | Développement | ISC |
| node_modules/p-cancelable | 2.1.1 | Développement | MIT |
| node_modules/p-limit | 3.1.0 | Développement | MIT |
| node_modules/path-is-absolute | 1.0.1 | Développement | MIT |
| node_modules/path-key | 3.1.1 | Développement | MIT |
| node_modules/pe-library | 0.4.1 | Développement | MIT |
| node_modules/picocolors | 1.1.1 | Développement | ISC |
| node_modules/picomatch | 4.0.7 | Développement | MIT |
| node_modules/pkijs | 3.4.3 | Développement | BSD-3-Clause |
| node_modules/pkijs/node_modules/@noble/hashes | 1.8.0 | Développement | MIT |
| node_modules/plist | 5.0.1 | Développement | MIT |
| node_modules/postject | 1.0.0-alpha.6 | Développement | MIT |
| node_modules/postject/node_modules/commander | 9.5.0 | Développement | MIT |
| node_modules/proc-log | 6.1.0 | Développement | ISC |
| node_modules/process-nextick-args | 2.0.1 | Développement | MIT |
| node_modules/progress | 2.0.3 | Développement | MIT |
| node_modules/promise-retry | 2.0.1 | Développement | MIT |
| node_modules/proper-lockfile | 4.1.2 | Développement | MIT |
| node_modules/pump | 3.0.4 | Développement | MIT |
| node_modules/pvtsutils | 1.3.6 | Développement | MIT |
| node_modules/pvutils | 1.2.0 | Développement | MIT |
| node_modules/quick-lru | 5.1.1 | Développement | MIT |
| node_modules/read-binary-file-arch | 1.0.6 | Développement | MIT |
| node_modules/readable-stream | 2.3.8 | Développement | MIT |
| node_modules/require-directory | 2.1.1 | Développement | MIT |
| node_modules/require-from-string | 2.0.2 | Développement | MIT |
| node_modules/resedit | 1.7.2 | Développement | MIT |
| node_modules/resolve-alpn | 1.2.1 | Développement | MIT |
| node_modules/responselike | 2.0.1 | Développement | MIT |
| node_modules/retry | 0.12.0 | Développement | MIT |
| node_modules/rimraf | 2.6.3 | Développement | ISC |
| node_modules/roarr | 2.15.4 | Développement | BSD-3-Clause |
| node_modules/safe-buffer | 5.1.2 | Développement | MIT |
| node_modules/sanitize-filename | 1.6.5 | Développement | WTFPL OR ISC |
| node_modules/sax | 1.8.1 | Production | BlueOak-1.0.0 |
| node_modules/semver | 7.8.6 | Production | ISC |
| node_modules/semver-compare | 1.0.0 | Développement | MIT |
| node_modules/serialize-error | 7.0.1 | Développement | MIT |
| node_modules/serialize-error/node_modules/type-fest | 0.13.1 | Développement | (MIT OR CC0-1.0) |
| node_modules/shebang-command | 2.0.0 | Développement | MIT |
| node_modules/shebang-regex | 3.0.0 | Développement | MIT |
| node_modules/signal-exit | 3.0.7 | Développement | ISC |
| node_modules/simple-update-notifier | 2.0.0 | Développement | MIT |
| node_modules/source-map | 0.6.1 | Développement | BSD-3-Clause |
| node_modules/source-map-support | 0.5.21 | Développement | MIT |
| node_modules/sprintf-js | 1.1.3 | Développement | BSD-3-Clause |
| node_modules/stat-mode | 1.0.0 | Développement | MIT |
| node_modules/string_decoder | 1.1.1 | Développement | MIT |
| node_modules/string-width | 4.2.3 | Développement | MIT |
| node_modules/strip-ansi | 6.0.1 | Développement | MIT |
| node_modules/sumchecker | 3.0.1 | Développement | Apache-2.0 |
| node_modules/supports-color | 7.2.0 | Développement | MIT |
| node_modules/temp | 0.9.4 | Développement | MIT |
| node_modules/temp-file | 3.4.0 | Développement | MIT |
| node_modules/tiny-async-pool | 1.3.0 | Développement | MIT |
| node_modules/tiny-typed-emitter | 2.1.0 | Production | MIT |
| node_modules/tinyglobby | 0.2.17 | Développement | MIT |
| node_modules/tmp | 0.2.7 | Développement | MIT |
| node_modules/tmp-promise | 3.0.3 | Développement | MIT |
| node_modules/truncate-utf8-bytes | 1.0.2 | Développement | WTFPL |
| node_modules/tslib | 2.9.1 | Développement | 0BSD |
| node_modules/type-fest | 3.13.1 | Production | (MIT OR CC0-1.0) |
| node_modules/undici | 7.30.5 | Développement | MIT |
| node_modules/undici-types | 7.24.6 | Développement | MIT |
| node_modules/universalify | 2.0.1 | Production | MIT |
| node_modules/unzipper | 0.12.5 | Développement | MIT |
| node_modules/unzipper/node_modules/fs-extra | 11.3.1 | Développement | MIT |
| node_modules/utf8-byte-length | 1.0.5 | Développement | (WTFPL OR MIT) |
| node_modules/util-deprecate | 1.0.2 | Développement | MIT |
| node_modules/webcrypto-core | 1.9.2 | Développement | MIT |
| node_modules/which | 5.0.0 | Développement | ISC |
| node_modules/wrap-ansi | 7.0.0 | Développement | MIT |
| node_modules/wrappy | 1.0.2 | Développement | ISC |
| node_modules/ws | 8.23.4 | Production | MIT |
| node_modules/xmlbuilder | 15.1.1 | Développement | MIT |
| node_modules/y18n | 5.0.8 | Développement | ISC |
| node_modules/yallist | 4.0.0 | Développement | ISC |
| node_modules/yargs | 17.7.3 | Développement | MIT |
| node_modules/yargs-parser | 21.1.1 | Développement | ISC |
| node_modules/yocto-queue | 0.1.0 | Développement | MIT |
