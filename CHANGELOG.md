## [1.39.2](https://github.com/omneo/omneo-sdk/compare/v1.39.1...v1.39.2) (2026-12-01)


### Bug Fixes

* **release:** commit releases as github-actions[bot] ([79b89d7](https://github.com/omneo/omneo-sdk/commit/79b89d76bc82b5180cad1879917cf15be757676b))

## [1.39.1](https://github.com/omneo/omneo-sdk/compare/v1.39.0...v1.39.1) (2026-12-01)


### Bug Fixes

* **release:** create releases with the workflow's own GitHub token ([8f4e3f1](https://github.com/omneo/omneo-sdk/commit/8f4e3f166e809d7cbe6f2f59c561fb6dc6fb9ecc))

# [1.39.0](https://github.com/omneo/omneo-sdk/compare/v1.38.0...v1.39.0) (2026-12-01)


### Features

* add a fetch option to the Omneo and ID clients (OM-8631) ([a838ff2](https://github.com/omneo/omneo-sdk/commit/a838ff2eeb192ff06aad7dbbd852da98d1c99856))

# [1.38.0](https://github.com/omneo/omneo-sdk/compare/v1.37.1...v1.38.0) (2026-08-04)


### Bug Fixes

* add comms raw type ([114f1ad](https://github.com/omneo/omneo-sdk/commit/114f1ad63103d758a782c03d7b05d5e889a01fcf))
* add exponential back-off to seedAppointmentDefinition retry loop ([d078fc9](https://github.com/omneo/omneo-sdk/commit/d078fc9c76bcc6e06661145d35f91e63c8cc006b))
* add link & unlink ([542b970](https://github.com/omneo/omneo-sdk/commit/542b9701482b7319e938ac9b9c5f0e2eeec7ce76))
* delete error ([5e3f8a6](https://github.com/omneo/omneo-sdk/commit/5e3f8a637f5aaac773fcc902c528e4d23b34402f))
* delete profile dates correctly ([ff407c1](https://github.com/omneo/omneo-sdk/commit/ff407c1d9d7ecadfd010bc3a442f17213c3e9b49))
* eslint error ([6f59a04](https://github.com/omneo/omneo-sdk/commit/6f59a0451066e810b62b7b3d3466c9e64ad07844))
* ignore some tests at this moment ([faca688](https://github.com/omneo/omneo-sdk/commit/faca688d438094f87bb38fd5bde725666907f1e7))
* ignore unit tests on some api ([76542ac](https://github.com/omneo/omneo-sdk/commit/76542ac3bcfee61fe1a222f586a708ccaf91799c))
* remove date check ([0896090](https://github.com/omneo/omneo-sdk/commit/0896090cc18166013dd99a65e342d85df6a371e3))
* remove format ([c8a8541](https://github.com/omneo/omneo-sdk/commit/c8a8541366144123afb3cc177e0f1955b5f0fead))
* remove link & unlink ([da5520b](https://github.com/omneo/omneo-sdk/commit/da5520b8ae11055ec26027fa1258cecb950c1859))
* revert ([b117ee4](https://github.com/omneo/omneo-sdk/commit/b117ee4953ca33bf755787ff913b5d2d7969fd2a))
* select an assignable tier definition in tier assign tests ([ba6b4f9](https://github.com/omneo/omneo-sdk/commit/ba6b4f95b6503ea02474f1db9e9bc1870a4a2ca4))
* timeout ([8f2a6cf](https://github.com/omneo/omneo-sdk/commit/8f2a6cfe38dee13b5eb3bff8d83b8faf9bbc23b7))
* unit test error on some api ([580d5a0](https://github.com/omneo/omneo-sdk/commit/580d5a02adf03f38862b2e1e6032c88ad4daaa06))
* unwrap paginated API token list and harden appointment seeds ([3c96637](https://github.com/omneo/omneo-sdk/commit/3c96637d67642c163767cd2265dcce13689d2b3c))
* update ([eeb7c6a](https://github.com/omneo/omneo-sdk/commit/eeb7c6a6f20be585d29182851df56bb412afc16d))
* update comms type ([1cb5d15](https://github.com/omneo/omneo-sdk/commit/1cb5d156145da695c679999ab6bd203b96e9f79e))
* update id sdk ([cd76a41](https://github.com/omneo/omneo-sdk/commit/cd76a414b44212fc470c687dae3163b6ea31db3e))
* update import paths ([3b6db97](https://github.com/omneo/omneo-sdk/commit/3b6db97556aba2ffde89f00b0898c7b3b47dfb81))
* update integration tests for linking and unassigned items ([3c55aca](https://github.com/omneo/omneo-sdk/commit/3c55aca3045b4b9645d3a25f3357ee3f380f8ccc))
* update list custom fields api ([4f4e9f3](https://github.com/omneo/omneo-sdk/commit/4f4e9f336e546c8bd450f2a151da4e96110a43f6))
* update method ([885caf6](https://github.com/omneo/omneo-sdk/commit/885caf6300a7e000fd1c564521bfef5679c31514))
* update response ([9b9d4b3](https://github.com/omneo/omneo-sdk/commit/9b9d4b32172e6553e00074f981c1f3974f1bce32))
* update unit test and types ([a408378](https://github.com/omneo/omneo-sdk/commit/a408378d1a25f24ab54f8df19f8b6226047a0c26))
* update unit tests ([918440f](https://github.com/omneo/omneo-sdk/commit/918440f955a633aa166633a2f3cb61b22210e3d3))


### Features

* add core apii to omneo sdk and relate types ([b2a99dc](https://github.com/omneo/omneo-sdk/commit/b2a99dc8297f30c50252efa985628ea747b28b3a))
* add integration tests for profile tiers and points management ([69ade74](https://github.com/omneo/omneo-sdk/commit/69ade74f6d7e9086b700ce7b685f0a70211c3ce2))
* add profile achievements api and unit test ([777174d](https://github.com/omneo/omneo-sdk/commit/777174d28ea5e5579314f79e155f9af77405543d))
* add profile benefits api and unit test ([ea1f748](https://github.com/omneo/omneo-sdk/commit/ea1f748628909306b64cc5fdff83d7b0028584f8))
* add profile orders path ([7a7a17c](https://github.com/omneo/omneo-sdk/commit/7a7a17c9f4aa607ea4a30ab55ab77cdf4b2b74ac))
* add profile redemptions api and unit test ([dda0f43](https://github.com/omneo/omneo-sdk/commit/dda0f43476cf881547870a618f196c588987bdeb))
* add profile rewards unit test ([331e03b](https://github.com/omneo/omneo-sdk/commit/331e03b26c025cb6694d679be21936a078fac78c))
* add profile transactions api and docs ([361560d](https://github.com/omneo/omneo-sdk/commit/361560d500000e7cac7a9739b29032350d3c1305))
* add unit test to custom fields ([7d26c12](https://github.com/omneo/omneo-sdk/commit/7d26c120f2cc910479c9e6450cef2d027dd1b1d4))
* add unit test to id profile orders ([fb2f01e](https://github.com/omneo/omneo-sdk/commit/fb2f01e8ba23e2f59625862d85041dbb7a4a5882))
* add unit test to list definition api ([872c50c](https://github.com/omneo/omneo-sdk/commit/872c50c4a923b81aaaad27eea137a40c40cb1f11))
* add unit test to profile orders ([9f9a9ed](https://github.com/omneo/omneo-sdk/commit/9f9a9ed36d9a10e9d6706e4341f1ca36007d4c3f))
* add unit test to profile transactions ([9ace4c4](https://github.com/omneo/omneo-sdk/commit/9ace4c48518a0898dc384a5ab9f1b3e36ff6968d))
* add unit tests ([c44da63](https://github.com/omneo/omneo-sdk/commit/c44da63ddb747527179f496943b1b1a3518bd307))
* add unit tests ([bc6cb1b](https://github.com/omneo/omneo-sdk/commit/bc6cb1bbe4ce1178b1783bf85e1f5807c0757099))
* added appointments endpoints for both ID and omneo clients ([f54d4a4](https://github.com/omneo/omneo-sdk/commit/f54d4a4a0662f913060ff248657ba03eaa88800c))
* profile credits and redeem ([491c113](https://github.com/omneo/omneo-sdk/commit/491c1139f0b8849cab78ecc010d6c736bb968b78))
* profile list share api ([74e3fba](https://github.com/omneo/omneo-sdk/commit/74e3fba76ba35e0e3b039c3d988a7e57f7f2b4f7))
* profile list share unit test ([68959b4](https://github.com/omneo/omneo-sdk/commit/68959b41a8dd5fff512760780341b7e9b33d88df))
* restructure file ([c6f6817](https://github.com/omneo/omneo-sdk/commit/c6f68171e4f4949caea2ed7250aba88008dcaacc))
* update credit definition and credits unit test ([c23dc60](https://github.com/omneo/omneo-sdk/commit/c23dc60d877b3c9aaaf5a01846ee369a54580ced))
* update credit definitions and credits api ([a9799e8](https://github.com/omneo/omneo-sdk/commit/a9799e8bc3d30e263e15cadb85200efef4a652e4))
* update profile list item api ([32afd37](https://github.com/omneo/omneo-sdk/commit/32afd37e8624dca3a4c78d3ea5e9e911959999e3))
* update profile list item unit test ([2d56206](https://github.com/omneo/omneo-sdk/commit/2d562068383d3e4f1d470d70206349638b0316d9))
* update unit test ([9c2c18b](https://github.com/omneo/omneo-sdk/commit/9c2c18b5d609a064772020d16a1ed4a8a76f0e55))

## [1.37.1](https://github.com/omneo/omneo-sdk/compare/v1.37.0...v1.37.1) (2025-08-29)


### Bug Fixes

* retry mobile secondary fix response ([cb7ced0](https://github.com/omneo/omneo-sdk/commit/cb7ced0cb1ebdeefb08928ba240e3bae9f4e885f))

# [1.37.0](https://github.com/omneo/omneo-sdk/compare/v1.36.0...v1.37.0) (2025-07-18)


### Bug Fixes

* add api call to docs ([011aad4](https://github.com/omneo/omneo-sdk/commit/011aad4019b7adc9d26f4ecc80d764436ac8f930))
* add api for get profiles by attribute values ([3703c74](https://github.com/omneo/omneo-sdk/commit/3703c745825e8c8c831a00e12a23e418d049eb25))
* allow empty id for anon token in ID Proxy request ([b842a75](https://github.com/omneo/omneo-sdk/commit/b842a75cf48ea7841de676fe45d10701d40e3be0))
* benefit delete test and update profile ([9631b1c](https://github.com/omneo/omneo-sdk/commit/9631b1c81b5470f810b34b35854e2a29c04ccaf4))
* ci error remove unused import type ([14f5162](https://github.com/omneo/omneo-sdk/commit/14f51625874ba231b10777240ab49ce2db60b119))
* empty line at the end of file ([a1da405](https://github.com/omneo/omneo-sdk/commit/a1da405f070ab116c816c55738b300acfd7b8b4e))
* remove invalidate endpoint on points and adjust import order ([e9747c0](https://github.com/omneo/omneo-sdk/commit/e9747c0d3e8a3eddc6c08a1c5854c08a57a0b070))
* remove log ([7da7265](https://github.com/omneo/omneo-sdk/commit/7da7265a1540d4d873c91186c5af3687b41e3fac))
* remove not exist api ([4e40c4f](https://github.com/omneo/omneo-sdk/commit/4e40c4f669cd4cdc968f9416972cf1b8c88ff311))
* remove then ([b1160ae](https://github.com/omneo/omneo-sdk/commit/b1160ae1549bef9cb679339702d40e7a312a94f2))
* remove unused ([37199d2](https://github.com/omneo/omneo-sdk/commit/37199d248f88e91a755fd50b23d2518b12f82630))
* remove unused import ([3458289](https://github.com/omneo/omneo-sdk/commit/3458289d075e2ab733a2b4b1c0b2dbc307a1e231))
* update comms and appearance update api function ([cc93c25](https://github.com/omneo/omneo-sdk/commit/cc93c25c35e8e474b6afa6a93962d80838570db9))
* update delete transaction claim test ([468d146](https://github.com/omneo/omneo-sdk/commit/468d14649e6ca7bdd6700138c2616939d696dc09))
* update id api and remove unused ([21b0913](https://github.com/omneo/omneo-sdk/commit/21b0913697ed7b0a18d0b34551fb4318aebbddf3))
* update id api docs ([8f0bca1](https://github.com/omneo/omneo-sdk/commit/8f0bca13ff6c5ff6d8b715910bc1a129e5a1580c))
* update id docs code ([874bce1](https://github.com/omneo/omneo-sdk/commit/874bce1399161b3a17ede122e8cb5db3a23c6a14))
* update issue date with dynamic ([414dc5c](https://github.com/omneo/omneo-sdk/commit/414dc5c8422c732a0f0fcd49003a734534b45a26))
* update profile region payload partial ([1a84088](https://github.com/omneo/omneo-sdk/commit/1a840880fa187b361693941456b385bb03bfbff9))
* update profile region payload partial 2 ([778642c](https://github.com/omneo/omneo-sdk/commit/778642c4d89e4d9187365a5a5a011298469a023b))
* update readme doc ([d306529](https://github.com/omneo/omneo-sdk/commit/d306529670b2d86dbb5f9fa4a0946d9c8c566dc6))


### Features

* add find method for custom attribute api ([221021e](https://github.com/omneo/omneo-sdk/commit/221021e6f788064cc1a658b04601c4737423f076))
* add profile regions api ([62d0da9](https://github.com/omneo/omneo-sdk/commit/62d0da93d384fa01096fd86201a5a9a5ceced334))
* add unit test for profile region api ([464904f](https://github.com/omneo/omneo-sdk/commit/464904f8417016e39601c63d593969f5c0bd378a))
* update id profile region api ([a8ed398](https://github.com/omneo/omneo-sdk/commit/a8ed3989e9019097d260ed0fc4f4c0947fe4db4b))
* update profile date update api and unit test ([7b55df1](https://github.com/omneo/omneo-sdk/commit/7b55df19ddbd8d447ed419d0bbdf1581ba3d122b))
* update region api ([6fd2af5](https://github.com/omneo/omneo-sdk/commit/6fd2af5753a8057d0b0b95a177115e31834e2052))

# [1.36.0](https://github.com/omneo/omneo-sdk/compare/v1.35.0...v1.36.0) (2025-03-24)


### Bug Fixes

* add address webhook type ([6fe39cb](https://github.com/omneo/omneo-sdk/commit/6fe39cb3a67f080151c696497d24ebdb61133ec1))
* add unit test to achievement definition ([670c6a4](https://github.com/omneo/omneo-sdk/commit/670c6a487213b2aa1d087495784111c5f5110575))
* remove log and add comment ([96f1d30](https://github.com/omneo/omneo-sdk/commit/96f1d304b3a85d87874870d83fa53e6ef91d0ba3))
* update typo issue and type definition ([e72aa86](https://github.com/omneo/omneo-sdk/commit/e72aa86d753e23a8dbb480e4cf37f51d6264b9f5))


### Features

* add achievement definition api support ([fa50144](https://github.com/omneo/omneo-sdk/commit/fa501441d3aa206cbfc6adb83ea4264c0e18b2e9))
* add connections proxy to id proxy profiles ([f4385f4](https://github.com/omneo/omneo-sdk/commit/f4385f44f7ae7895579bba457fd6413599fedd89))
* add transaction claim api ([ccb0c3d](https://github.com/omneo/omneo-sdk/commit/ccb0c3dd705dc53f8c58f3d6f2b962fbed3b81b5))
* add unit test for transaction claims endpoint ([ac93936](https://github.com/omneo/omneo-sdk/commit/ac939360e50469491a20b73ffce78a79413084b0))

# [1.35.0](https://github.com/omneo/omneo-sdk/compare/v1.34.0...v1.35.0) (2025-02-04)


### Bug Fixes

* add missing api scopes ([eb4a550](https://github.com/omneo/omneo-sdk/commit/eb4a550647df2b87ff79221bc84f4fc40418232d))
* add missing function param for updating profile comms ([e6c66de](https://github.com/omneo/omneo-sdk/commit/e6c66dee709d5cb301c07d3b0e07c81c025dc518))
* allow meta on profile redeem ([075e6ef](https://github.com/omneo/omneo-sdk/commit/075e6ef5070bd70d18037ee379d14b48c9ab7c54))
* audits auditable_id null ([19e7769](https://github.com/omneo/omneo-sdk/commit/19e7769eeef700de13f883fa0540f0dae60e932c))
* list has pagination ([ad7fda4](https://github.com/omneo/omneo-sdk/commit/ad7fda4d5ae0090baa35ee5f9bbf647c2aa60eb4))
* refactor util file ([83bb1fa](https://github.com/omneo/omneo-sdk/commit/83bb1fae82f68801251a8ec5587d4c0ef8c3ccd9))
* remove unused import ([1f6ed92](https://github.com/omneo/omneo-sdk/commit/1f6ed92c5216568e5f760991c3f884794be352f2))
* update namespace and handle for custom attribute ([8073c50](https://github.com/omneo/omneo-sdk/commit/8073c508151097ba274e9f5a7a67b93147fea646))
* update typo issue and fix test value ([876bdf2](https://github.com/omneo/omneo-sdk/commit/876bdf2964b2699c381b1d58365bb68128764344))
* update unit test for delete profile custom attributes ([0348084](https://github.com/omneo/omneo-sdk/commit/034808402f608132478f271aa0b0f1fed6ddc07f))
* update unit test for id delete profile custom attribute ([a8db22b](https://github.com/omneo/omneo-sdk/commit/a8db22b6adcc5dd4915eb5e76e425785bba91a38))


### Features

* add automations ([9d69fab](https://github.com/omneo/omneo-sdk/commit/9d69fab832c00a52f3760cda832b1618b2bf33d7))
* add brands ([d207504](https://github.com/omneo/omneo-sdk/commit/d20750484724b0e30d5ec32e253e6eb5629b1d64))
* add profile benefits ([78a7e0d](https://github.com/omneo/omneo-sdk/commit/78a7e0dde37376322d75f3fca1c90ff78aca5dfb))
* add triggers ([307d0f3](https://github.com/omneo/omneo-sdk/commit/307d0f3f1cde5bcb0c9f1269461d49ea309011b6))
* get profile identities by id ([2c73063](https://github.com/omneo/omneo-sdk/commit/2c7306390b11bfeb5cb775dfe9f486c43287c36b))

# [1.34.0](https://github.com/omneo/omneo-sdk/compare/v1.33.1...v1.34.0) (2025-01-09)


### Bug Fixes

* add timezone for date test ([b863438](https://github.com/omneo/omneo-sdk/commit/b8634387442fc074ebf8fe842b11b51740f2c943))
* delete reward unit test ([c9af034](https://github.com/omneo/omneo-sdk/commit/c9af03423a1a4173f559ec36b498498748c802ac))
* delete unused reward definition fixed ([568b7a6](https://github.com/omneo/omneo-sdk/commit/568b7a678e62e08751a372cba3336f437e58a8e8))
* fix typo in param ([ef91b85](https://github.com/omneo/omneo-sdk/commit/ef91b8597cf0d068b3ec72dc7f744099736a83cb))
* merge code ([ac0aacc](https://github.com/omneo/omneo-sdk/commit/ac0aacc06fe715e0c32f388d440c77b94261775a))
* refactor get random string ([db12bf2](https://github.com/omneo/omneo-sdk/commit/db12bf28dcf26a8f934cb611280c72e1764f370d))
* remove ID resource type of resource ([1978f25](https://github.com/omneo/omneo-sdk/commit/1978f254f49574734c5f443d58ef6af104ec4645))
* remove luxton package and refactor util function ([06de65e](https://github.com/omneo/omneo-sdk/commit/06de65e46627a3ab701df69964a28264126e0074))
* remove unused log ([c817397](https://github.com/omneo/omneo-sdk/commit/c8173974b2e7670e54ea266ccf5b73622da6a70c))
* return full paginated object for tags ([6f477fb](https://github.com/omneo/omneo-sdk/commit/6f477fb36cdd8a7fb010703de98b971855aff904))
* typing error and add readme for countries ([628a640](https://github.com/omneo/omneo-sdk/commit/628a640aeb1307419c080dccfe47fb0e722847bc))
* unit test if the deletion fails ([2b0a534](https://github.com/omneo/omneo-sdk/commit/2b0a5347dd8ae9c3a49c1dac9f8336bd23c7dd84))
* unit test t on dates ([2d039d9](https://github.com/omneo/omneo-sdk/commit/2d039d9dbff482684516f3c8eec81a2839763195))
* update handles to id typo ([d8cdfcb](https://github.com/omneo/omneo-sdk/commit/d8cdfcbb363333a1a432abb888f1393f692b5347))
* update handles to id typo ([c482302](https://github.com/omneo/omneo-sdk/commit/c4823026c83ded99bfb760f00c108b6ad891a228))
* update imports for ID Resource ([7386634](https://github.com/omneo/omneo-sdk/commit/7386634e7895c378cfa37ccde9703d8d90b90405))
* update name for dates ([3d3ad54](https://github.com/omneo/omneo-sdk/commit/3d3ad54bd594f9ffdf222e1ec1df90864861acc9))
* update naming issue ([e6a5b74](https://github.com/omneo/omneo-sdk/commit/e6a5b747118c3e6ff47cb2518c435125e67283fb))
* update profile dates name ([fdc78dc](https://github.com/omneo/omneo-sdk/commit/fdc78dc69f4e332fdde7faea197b81d586d4c9c4))
* update reward definitions and fix unit test ([5b82219](https://github.com/omneo/omneo-sdk/commit/5b822191883a3eb1dc93119b94f8cb3451399a6e))
* update sample ([a31ee55](https://github.com/omneo/omneo-sdk/commit/a31ee550d9fe2798bc5859011dbfc03d368fcced))
* update type imports for connections and roles ([0c9b21b](https://github.com/omneo/omneo-sdk/commit/0c9b21b097a2560ce2bc94bb51a0f246b935758c))
* update typo naming and list unit test ([c80d1cc](https://github.com/omneo/omneo-sdk/commit/c80d1ccd700377d48eb0b78bbdf7295c31cc993c))
* update unit test on region ([f8d4ab9](https://github.com/omneo/omneo-sdk/commit/f8d4ab9a48b3a1ffc9e0008ed42a6b747a2de5b8))
* update unit test order and typo issue ([424834f](https://github.com/omneo/omneo-sdk/commit/424834f1d4174d5380878d1c453f9be568b90b98))
* update webhook 404 unit test ([2cb761c](https://github.com/omneo/omneo-sdk/commit/2cb761c035871ebe0d2f4ba6024f8bfce731ffd6))


### Features

* add benefit definitions ([01e193c](https://github.com/omneo/omneo-sdk/commit/01e193cc42aa174a19325f6172c8732151eaceb5))
* add benefit get by handle ([e32823e](https://github.com/omneo/omneo-sdk/commit/e32823eb4e9a527800fd537466bba224655a2f52))
* add benefits ([aedc53b](https://github.com/omneo/omneo-sdk/commit/aedc53bf4fb3a61f74200b2db26e869f7e6ab497))
* add get profile dates and delete dates support ([98d2334](https://github.com/omneo/omneo-sdk/commit/98d2334cf2c2ce77f57abafb2bd3be617984cdf2))
* add health ([22ae2eb](https://github.com/omneo/omneo-sdk/commit/22ae2ebf39d5a32efe7efcc5271a31e098dc6e56))
* add profile batch ([96b6bd5](https://github.com/omneo/omneo-sdk/commit/96b6bd5efdf279af1621fc21c892f12407c6e7b6))
* add profile sync and docs for tiers and sync ([3a91709](https://github.com/omneo/omneo-sdk/commit/3a9170979b32ea890ccc8e016e84f1a303242e82))
* add profile tiers to ID and Omneo ([997d5de](https://github.com/omneo/omneo-sdk/commit/997d5deaea1a7a29b1501422a408fa5d8a87bab3))
* add profile update-type ([4148d1f](https://github.com/omneo/omneo-sdk/commit/4148d1ff2f8796bf6746fa52bff9c70175a6ab1b))
* add profile update-type ([ceba2a6](https://github.com/omneo/omneo-sdk/commit/ceba2a6e34beda75ed3578a2f54cd11353011460))
* add regions api endpoint ([6c67104](https://github.com/omneo/omneo-sdk/commit/6c67104f91f8e9cced511bf190287434425971ac))
* add rewards definition api to sdk ([5b43885](https://github.com/omneo/omneo-sdk/commit/5b43885a22eae02a773c2c173d35b2012aa0ddb2))
* add roles ([72a10d2](https://github.com/omneo/omneo-sdk/commit/72a10d2947c4cd94463bc33654f3ceeda67c2b0f))
* add search profile by identifier ([fd58945](https://github.com/omneo/omneo-sdk/commit/fd58945f6dadfed65e4e6d8df3221b89c8ec4630))
* add settings ([6cd095d](https://github.com/omneo/omneo-sdk/commit/6cd095da381ef3495561f26c636a3c64b9b4aa7c))
* add statuses ([093e394](https://github.com/omneo/omneo-sdk/commit/093e3949a2b0cce10b8149bc3f43954273403931))
* add support for country api endpoint ([8ec5b58](https://github.com/omneo/omneo-sdk/commit/8ec5b586dd61e25b2b5c9dbeef5936a1e190f758))
* add support for rewards api endpoint ([234f361](https://github.com/omneo/omneo-sdk/commit/234f361df3ae33612411eb8469e3d82742237657))
* add systems ([3a6119b](https://github.com/omneo/omneo-sdk/commit/3a6119bda75253559e5b6e788195b41fb7176eb0))
* add systems ([ceb33d2](https://github.com/omneo/omneo-sdk/commit/ceb33d27fd723023a26b35b1d400d0976f6a96ad))
* add tags ([5a0fc20](https://github.com/omneo/omneo-sdk/commit/5a0fc202a40d3fa41e34783993dbdbb8f08b4d79))
* add targets ([5ff7350](https://github.com/omneo/omneo-sdk/commit/5ff7350aeda2eedc66b3ce1cfec75e5997d6ca31))
* add users ([fe00143](https://github.com/omneo/omneo-sdk/commit/fe0014351aa12f8f1080fcd10d4e809380c98136))
* add users me ([c6d4246](https://github.com/omneo/omneo-sdk/commit/c6d424649d76609f23380c44f09cf4804cc333e8))
* refactor profiles ([5f7196f](https://github.com/omneo/omneo-sdk/commit/5f7196f77c1bdf654ad6ef3e763c9153effce0a4))

## [1.33.1](https://github.com/omneo/omneo-sdk/compare/v1.33.0...v1.33.1) (2024-12-01)


### Bug Fixes

* update API scopes type to all scopes ([6bbea41](https://github.com/omneo/omneo-sdk/commit/6bbea411dc84edc264921bcdc90dfb94cf8e66d3))

# [1.33.0](https://github.com/omneo/omneo-sdk/compare/v1.32.0...v1.33.0) (2024-12-01)


### Bug Fixes

* parms are not optional in all get endpoints ([34cd79c](https://github.com/omneo/omneo-sdk/commit/34cd79c7653d1ba6b2eaef437012e932f8348de4))
* update AddressRequest to AddressInput for consistency ([b875479](https://github.com/omneo/omneo-sdk/commit/b8754797089f4252ac7f32da5f111346113d36c8))
* update Currencies class name ([81284c6](https://github.com/omneo/omneo-sdk/commit/81284c687e1c10d99985798845203c2678318b69))


### Features

* add APIScopes type ([69d597b](https://github.com/omneo/omneo-sdk/commit/69d597b5747fed9815ff732787b0200dafa75862))
* add currencies ([2426a69](https://github.com/omneo/omneo-sdk/commit/2426a696bf115a93412f9df6c8ce8032cf204edf))
* add more input types to getConnectionInputParams ([862af8e](https://github.com/omneo/omneo-sdk/commit/862af8e82f0b503d994cb50c0fbbda207e21cc29))
* add omneo webhooks ([05b6d83](https://github.com/omneo/omneo-sdk/commit/05b6d83d2a219c4a79577e6cb60ba7c499eef0d8))
* add permissions ([fa57ea9](https://github.com/omneo/omneo-sdk/commit/fa57ea9e72a9e4e03fb07ecc10114fecca2ecd1a))
* add points ([ba96a07](https://github.com/omneo/omneo-sdk/commit/ba96a0729f56cbb441130ad6382c33df98886492))
* add verifyToken to omneoClient auth ([ebd8b62](https://github.com/omneo/omneo-sdk/commit/ebd8b62bfe934b36453f5a22546204fc3742c03c))
* improve call parsing of HTTP responses ([4bccc13](https://github.com/omneo/omneo-sdk/commit/4bccc134894d99f778522a52ba03f5f69939ca08))

# [1.32.0](https://github.com/omneo/omneo-sdk/compare/v1.31.0...v1.32.0) (2024-11-29)


### Bug Fixes

* remove unused import ([c6662e4](https://github.com/omneo/omneo-sdk/commit/c6662e4785411b2a301bfdd8edba1d3cf04691a7))
* update profile types to add nullable attributes ([f0c3951](https://github.com/omneo/omneo-sdk/commit/f0c39516d8d60177de55cc084cdf7fbc5e060489))
* update readme doc and with pagination ([590f887](https://github.com/omneo/omneo-sdk/commit/590f887c7373f2c5344d63e45cc771c44b5450db))


### Features

* add audits to omneo ([4517521](https://github.com/omneo/omneo-sdk/commit/4517521de38449d8c64378de2c04ef0d511dce8e))
* add identities list endpoint and support params for it ([28c4226](https://github.com/omneo/omneo-sdk/commit/28c422668dd3384e6c9aa214e700a7be8d5419bb))
* add profiles createList ([1dbaaf5](https://github.com/omneo/omneo-sdk/commit/1dbaaf59835e36f14e1f074ef4b84a2bbb687b0d))
* breaking change: list() endpoints return pagination response body ([01e46d2](https://github.com/omneo/omneo-sdk/commit/01e46d23962508d5abf45f09a9818990a8f54ad2))

# [1.31.0](https://github.com/omneo/omneo-sdk/compare/v1.30.0...v1.31.0) (2024-11-25)


### Bug Fixes

* check for failed status in call ([a5e3ddf](https://github.com/omneo/omneo-sdk/commit/a5e3ddfee52bd7e68a13869f4b62dabe1749bfa7))
* custom field delete now returns void ([d46ab92](https://github.com/omneo/omneo-sdk/commit/d46ab923d7f1071d7852e9db50a7f8b67a552705))
* fix method on getAPITokens ([ba29e0d](https://github.com/omneo/omneo-sdk/commit/ba29e0df2d4c910de4f6aaa64f381b67de67a229))
* if response has json return json ([0a410fe](https://github.com/omneo/omneo-sdk/commit/0a410fe5e122a2f3f23728f658c912d49dfe6ca8))


### Features

* add API token Get, Get ID, Delete ([bb9c4af](https://github.com/omneo/omneo-sdk/commit/bb9c4af76e5897037b0af0cc4c197548d2d35773))
* add various missing endpoints, docs and types ([1a32585](https://github.com/omneo/omneo-sdk/commit/1a3258571352703e956ae7780a549dfe7a81c184))

# [1.30.0](https://github.com/omneo/omneo-sdk/compare/v1.29.0...v1.30.0) (2024-11-14)


### Features

* added test for TXN with product_variant_id ([c617df7](https://github.com/omneo/omneo-sdk/commit/c617df7079ebae405e37b5011c6c65da8ea6862e))
* added transaction create integration test ([4f233f8](https://github.com/omneo/omneo-sdk/commit/4f233f849db88c352232f04b993bf8dce4f68a2f))
* added TXN update-create ([66692b3](https://github.com/omneo/omneo-sdk/commit/66692b34f596e65dad60022ddb3f87a34205a965))
* added update transaction test ([9652a36](https://github.com/omneo/omneo-sdk/commit/9652a3612de690abe8f9ce9415cb86cf5c6cf74e))
* allow set IDTokenExp when constructing the ID class ([5be8d3a](https://github.com/omneo/omneo-sdk/commit/5be8d3a0172ab795c750bd8253eb7629672cbfc5))
* reenable api fix for update txn ([d677cda](https://github.com/omneo/omneo-sdk/commit/d677cda58abe29e6145ef4fb91f31f9ffda26488))
* updated transaction types ([5a454f5](https://github.com/omneo/omneo-sdk/commit/5a454f51640b0316ebf1aaf72848c11cc8bad162))
* updated types for is_void and receipt_is_email to be optional ([a718f38](https://github.com/omneo/omneo-sdk/commit/a718f38befbbcff84576b8ada69eafd908161bcb))

# [1.29.0](https://github.com/omneo/omneo-sdk/compare/v1.28.2...v1.29.0) (2024-11-12)


### Bug Fixes

* removed unnecessary Merge type ([c3390b1](https://github.com/omneo/omneo-sdk/commit/c3390b1eb4934d53c2d124978cb02ca80b453604))


### Features

* add params to getConnections. ([e4c6c34](https://github.com/omneo/omneo-sdk/commit/e4c6c34fafd2125764e7b6267921b6cd9a4fb7c5))
* merge profile endpoint added ([71fdcc5](https://github.com/omneo/omneo-sdk/commit/71fdcc596b2ab0efd1eb6b35262e1c6db24a5a35))
* updated with Merge types ([c8ec62b](https://github.com/omneo/omneo-sdk/commit/c8ec62bd877480ddfd44752d13ad2f5b1faef200))

## [1.28.2](https://github.com/omneo/omneo-sdk/compare/v1.28.1...v1.28.2) (2024-11-07)


### Bug Fixes

* issue where call handler fails on endpoints without response body ([972e8d9](https://github.com/omneo/omneo-sdk/commit/972e8d92e805905a3eb9175580f3053bdc2415f8))

## [1.28.1](https://github.com/omneo/omneo-sdk/compare/v1.28.0...v1.28.1) (2024-10-23)


### Bug Fixes

* update docs and force deploy ([c7d0b5b](https://github.com/omneo/omneo-sdk/commit/c7d0b5b9f03e44192571ca4e4ea8a7ef9997c820))

# [1.28.0](https://github.com/omneo/omneo-sdk/compare/v1.27.0...v1.28.0) (2024-10-23)


### Features

* add ID Proxy and update multiple functions ([125117f](https://github.com/omneo/omneo-sdk/commit/125117f3e936e2d7f595692d25cad795c7b118ef))

# [1.28.0](https://github.com/omneo/omneo-sdk/compare/v1.27.0...v1.28.0) (2024-10-23)


### Features

* add ID Proxy and update multiple functions ([125117f](https://github.com/omneo/omneo-sdk/commit/125117f3e936e2d7f595692d25cad795c7b118ef))

# [1.28.0](https://github.com/omneo/omneo-sdk/compare/v1.27.0...v1.28.0) (2024-10-23)


### Features

* add ID Proxy and update multiple functions ([125117f](https://github.com/omneo/omneo-sdk/commit/125117f3e936e2d7f595692d25cad795c7b118ef))

# [1.28.0](https://github.com/omneo/omneo-sdk/compare/v1.27.0...v1.28.0) (2024-10-23)


### Features

* add ID Proxy and update multiple functions ([125117f](https://github.com/omneo/omneo-sdk/commit/125117f3e936e2d7f595692d25cad795c7b118ef))

# [1.27.0](https://github.com/omneo/omneo-sdk/compare/v1.26.1...v1.27.0) (2024-08-28)


### Features

* Add Interactions ([e9ae4dd](https://github.com/omneo/omneo-sdk/commit/e9ae4dd63e92426d090487236121905f953fdaa2))

## [1.26.1](https://github.com/omneo/omneo-sdk/compare/v1.26.0...v1.26.1) (2024-07-02)


### Bug Fixes

* Fix profile rewards and transaction types ([604cb82](https://github.com/omneo/omneo-sdk/commit/604cb820c19b021d24015f060d8d50f23c73d20c))

# [1.26.0](https://github.com/omneo/omneo-sdk/compare/v1.25.0...v1.26.0) (2024-07-01)


### Features

* add profile transactions ([95526f9](https://github.com/omneo/omneo-sdk/commit/95526f94bb7c25f4346480c781403b5e908ac0cf))

# [1.25.0](https://github.com/omneo/omneo-sdk/compare/v1.24.0...v1.25.0) (2024-04-29)


### Features

* Allow override baseURL in omneo class ([2369754](https://github.com/omneo/omneo-sdk/commit/2369754d62f917dedb3cdc8c00ff605496081a9a))

# [1.24.0](https://github.com/omneo/omneo-sdk/compare/v1.23.0...v1.24.0) (2024-01-19)


### Features

* Add option findLatest to findIdentityInProfile ([e2842b7](https://github.com/omneo/omneo-sdk/commit/e2842b7371925c41fa93d85055a3f9cde89b46a5))
* Add option findLatest to findIdentityInProfile ([b94992b](https://github.com/omneo/omneo-sdk/commit/b94992b2862ec58f16f7f8049a99761180daf8fa))

# [1.23.0](https://github.com/omneo/omneo-sdk/compare/v1.22.0...v1.23.0) (2023-09-25)


### Features

* add profile dates ([a3f2f93](https://github.com/omneo/omneo-sdk/commit/a3f2f93bfb0d85ba193a44f21075ba6bee82f83d))

# [1.22.0](https://github.com/omneo/omneo-sdk/compare/v1.21.1...v1.22.0) (2023-09-22)


### Features

* Add Aggregation types and profile handler ([ca7ad7d](https://github.com/omneo/omneo-sdk/commit/ca7ad7df862d38f74534234c7b387ea52ced947d))

## [1.21.1](https://github.com/omneo/omneo-sdk/compare/v1.21.0...v1.21.1) (2023-09-19)


### Bug Fixes

* Change getConnectionProfileData to getConnectionProfileInfo ([f039132](https://github.com/omneo/omneo-sdk/commit/f03913276471e4731056aad75393d8e32147b2c3))

# [1.21.0](https://github.com/omneo/omneo-sdk/compare/v1.20.0...v1.21.0) (2023-09-18)


### Features

* Add profile connections ([1733b8b](https://github.com/omneo/omneo-sdk/commit/1733b8bc2a9c06de8dd417eeaabcf9a49a64f1e4))

# [1.20.0](https://github.com/omneo/omneo-sdk/compare/v1.19.3...v1.20.0) (2023-09-15)


### Features

* add profile redeem ([457ccb6](https://github.com/omneo/omneo-sdk/commit/457ccb6b07036ab07b662b9d038f233653399766))

## [1.19.3](https://github.com/omneo/omneo-sdk/compare/v1.19.2...v1.19.3) (2023-09-11)


### Bug Fixes

* Make profile_id required on interaction request ([025cd75](https://github.com/omneo/omneo-sdk/commit/025cd759b2074bdef7e021891eaaf5bfb50940fe))

## [1.19.2](https://github.com/omneo/omneo-sdk/compare/v1.19.1...v1.19.2) (2023-08-25)


### Bug Fixes

* Add order fields and Order Webhook Context ([2edd1d4](https://github.com/omneo/omneo-sdk/commit/2edd1d46dabb511992263b3840c441cfa114101b))
* fix typo in payment ([8c9e52c](https://github.com/omneo/omneo-sdk/commit/8c9e52c5d69822a4eedea92da2e2532581a4e045))
* Update identities endpoints to match api ([5223f47](https://github.com/omneo/omneo-sdk/commit/5223f475b1a152444df959082f60f8cbe351866f))
* Update types for profile, order, redemption and transaction ([8b7fb29](https://github.com/omneo/omneo-sdk/commit/8b7fb2947402505d05af9ae73f8f3f781a4675b3))

## [1.19.1](https://github.com/omneo/omneo-sdk/compare/v1.19.0...v1.19.1) (2023-08-18)


### Bug Fixes

* Correct AddressRequest partial typings ([bf2c186](https://github.com/omneo/omneo-sdk/commit/bf2c186d9353f34ae7fa7fb4a1ee089638fe2cad))

# [1.19.0](https://github.com/omneo/omneo-sdk/compare/v1.18.0...v1.19.0) (2023-07-03)


### Features

* Add createProfileByDelegation ([a052777](https://github.com/omneo/omneo-sdk/commit/a0527771e96c9eea9fcd9c3d49fdcc26b9003754))

# [1.18.0](https://github.com/omneo/omneo-sdk/compare/v1.17.0...v1.18.0) (2023-07-01)


### Features

* Add orders ([b6e6714](https://github.com/omneo/omneo-sdk/commit/b6e6714b5cf8d0990ee7dae1e6342f49637403a4))

# [1.17.0](https://github.com/omneo/omneo-sdk/compare/v1.16.0...v1.17.0) (2023-06-15)


### Features

* Add profile interaction ([34f79ad](https://github.com/omneo/omneo-sdk/commit/34f79ad5217cc5c23dbfe418ea363c7a5c2dc8e4))

# [1.16.0](https://github.com/omneo/omneo-sdk/compare/v1.15.0...v1.16.0) (2023-04-19)


### Features

* Queue Product ([0b63d7c](https://github.com/omneo/omneo-sdk/commit/0b63d7cd6f4df0869f8c4f17d43fbfbd29dc4dad))

# [1.15.0](https://github.com/omneo/omneo-sdk/compare/v1.14.4...v1.15.0) (2023-04-13)


### Features

* Add Create/Update products ([ad684f0](https://github.com/omneo/omneo-sdk/commit/ad684f021cad2859017ca0b09f0bbb8b6881fed1))

## [1.14.4](https://github.com/omneo/omneo-sdk/compare/v1.14.3...v1.14.4) (2023-03-30)


### Bug Fixes

* Fix bug where response data not returned in correct format when retryMobileSecondary is true ([d691fd7](https://github.com/omneo/omneo-sdk/commit/d691fd74a3fb9d77173ce313859459939a4e9cfa))

## [1.14.3](https://github.com/omneo/omneo-sdk/compare/v1.14.2...v1.14.3) (2023-03-29)


### Bug Fixes

* add createInteraction to sdk class ([f95385f](https://github.com/omneo/omneo-sdk/commit/f95385f93744412b73f4a4399a0fc5dc2d226014))

## [1.14.2](https://github.com/omneo/omneo-sdk/compare/v1.14.1...v1.14.2) (2023-03-27)


### Bug Fixes

* Fix status and error check in createProfile for retryMobileSecondary ([44eab48](https://github.com/omneo/omneo-sdk/commit/44eab489c29dc40b42359d56c543e443cf8285d3))

## [1.14.1](https://github.com/omneo/omneo-sdk/compare/v1.14.0...v1.14.1) (2023-03-07)


### Bug Fixes

*  change type of ID in location ([0fc1bf1](https://github.com/omneo/omneo-sdk/commit/0fc1bf1d6cbeeddda337e22143492a793a587ad6))

# [1.14.0](https://github.com/omneo/omneo-sdk/compare/v1.13.5...v1.14.0) (2023-03-07)


### Features

* add getLocationByID ([082f37e](https://github.com/omneo/omneo-sdk/commit/082f37ed8ba7d4d4aee326d6edc2c8eedf997ee7))

## [1.13.5](https://github.com/omneo/omneo-sdk/compare/v1.13.4...v1.13.5) (2023-03-06)


### Bug Fixes

* Add nulls to location ([448d820](https://github.com/omneo/omneo-sdk/commit/448d820dfa121c89b4b8f7a5cdb4f7ec4ccd8217))

## [1.13.4](https://github.com/omneo/omneo-sdk/compare/v1.13.3...v1.13.4) (2023-03-06)


### Bug Fixes

* Add omneo type to types export ([17e720e](https://github.com/omneo/omneo-sdk/commit/17e720e218f7bf6a47c35e5ca786e8491a2051cc))

## [1.13.3](https://github.com/omneo/omneo-sdk/compare/v1.13.2...v1.13.3) (2023-03-05)


### Bug Fixes

* remove commas in types ([a3a940c](https://github.com/omneo/omneo-sdk/commit/a3a940cdc4eef2515150941dd61104b2038a1adb))

## [1.13.2](https://github.com/omneo/omneo-sdk/compare/v1.13.1...v1.13.2) (2023-03-03)


### Bug Fixes

* Return correct type for profile comms/appearance ([7992966](https://github.com/omneo/omneo-sdk/commit/7992966b277f1ab845fbe01aa462bf8508f42bf8))

## [1.13.1](https://github.com/omneo/omneo-sdk/compare/v1.13.0...v1.13.1) (2023-03-03)


### Bug Fixes

* Add location to transaction item and fix build step ([912497f](https://github.com/omneo/omneo-sdk/commit/912497f1e4ddbc67cd308b1445f1904f77b873d9))

# [1.13.0](https://github.com/omneo/omneo-sdk/compare/v1.12.0...v1.13.0) (2023-03-03)


### Features

* add transaction types ([74ece45](https://github.com/omneo/omneo-sdk/commit/74ece4539740f755cb24c849228f6a127a5b8144))

# [1.12.0](https://github.com/omneo/omneo-sdk/compare/v1.11.0...v1.12.0) (2023-03-03)


### Features

* add profile comms and appearance ([1419b4a](https://github.com/omneo/omneo-sdk/commit/1419b4a20fe1d159f4b284f7276e7be1a36ab0b2))

# [1.11.0](https://github.com/omneo/omneo-sdk/compare/v1.10.1...v1.11.0) (2023-01-24)


### Features

* Add deleteTenantCustomField ([7ff9106](https://github.com/omneo/omneo-sdk/commit/7ff9106448fb2dd444189d296a9b5b6aba313ba7))

## [1.10.1](https://github.com/omneo/omneo-sdk/compare/v1.10.0...v1.10.1) (2023-01-24)


### Bug Fixes

* Remove data property from createAPIToken response ([e28395b](https://github.com/omneo/omneo-sdk/commit/e28395be0c0d5fd1544bf7bb370796b596cd259c))

# [1.10.0](https://github.com/omneo/omneo-sdk/compare/v1.9.1...v1.10.0) (2023-01-24)


### Features

* Add createAPITokens, getEnvironmentSettings, updateTenantCustomField, createTenantCustomField ([e68ab26](https://github.com/omneo/omneo-sdk/commit/e68ab265f45adacd8b934b21b22dd85cde988b81))

## [1.9.1](https://github.com/omneo/omneo-sdk/compare/v1.9.0...v1.9.1) (2023-01-22)


### Bug Fixes

* Remove namespace from identity types ([4f3f02c](https://github.com/omneo/omneo-sdk/commit/4f3f02c1f63eb7c5655ef295a2d4b65991c669a8))

# [1.9.0](https://github.com/omneo/omneo-sdk/compare/v1.8.0...v1.9.0) (2023-01-20)


### Features

* add getProducts ([9324636](https://github.com/omneo/omneo-sdk/commit/932463697c07bd887c9dc5e3f56d942e9a262db1))

# [1.8.0](https://github.com/omneo/omneo-sdk/compare/v1.7.0...v1.8.0) (2023-01-20)


### Features

* getTenantCustomFields ([3cbbec3](https://github.com/omneo/omneo-sdk/commit/3cbbec3ee8152d294764474427e4d8236c1428dc))

# [1.7.0](https://github.com/omneo/omneo-sdk/compare/v1.6.1...v1.7.0) (2023-01-10)


### Features

* Add queue transaction ([782184f](https://github.com/omneo/omneo-sdk/commit/782184f01d274c5e48c5af74637d2d9b5a04554d))

## [1.6.1](https://github.com/omneo/omneo-sdk/compare/v1.6.0...v1.6.1) (2022-12-21)


### Bug Fixes

* return full body in listTransactions/Profiles ([4cc06fb](https://github.com/omneo/omneo-sdk/commit/4cc06fbb950f3106025803e5e79499e25074cd55))

# [1.6.0](https://github.com/omneo/omneo-sdk/compare/v1.5.0...v1.6.0) (2022-12-21)


### Features

* add profile points ([574294a](https://github.com/omneo/omneo-sdk/commit/574294a509bf0d1c334981d704dcb8726e827b78))

# [1.5.0](https://github.com/omneo/omneo-sdk/compare/v1.4.0...v1.5.0) (2022-12-21)


### Features

* add profile points ([dee52d2](https://github.com/omneo/omneo-sdk/commit/dee52d21c5d783747c0a469ce7c865a26c7ecfd6))

# [1.4.0](https://github.com/omneo/omneo-sdk/compare/v1.3.0...v1.4.0) (2022-12-21)


### Features

* Add List profiles/transactions ([d5c2037](https://github.com/omneo/omneo-sdk/commit/d5c2037585462b3776850ac3d66c8535a12341a5))

# [1.3.0](https://github.com/omneo/omneo-sdk/compare/v1.2.0...v1.3.0) (2022-12-09)


### Bug Fixes

* Fix interaction endpoint ([60255d4](https://github.com/omneo/omneo-sdk/commit/60255d44c4a90031fe4d5ea8a352153c0b7eca5e))


### Features

* Add more profile functions and types ([1439c5e](https://github.com/omneo/omneo-sdk/commit/1439c5e233af5c8e5bf9c0ebc0d25a875cfa4686))


### Performance Improvements

* Major refactor and add more types ([ecb953f](https://github.com/omneo/omneo-sdk/commit/ecb953ff01e1af0c9136b00e0df06ad17423ebab))

# [1.2.0](https://github.com/omneo/omneo-sdk/compare/v1.1.0...v1.2.0) (2022-12-07)


### Features

* add profile lists ([1ec421a](https://github.com/omneo/omneo-sdk/commit/1ec421af2b1fd78181e13b8e4c6444e6f8b0eabe))

# [1.1.0](https://github.com/omneo/omneo-sdk/compare/v1.0.0...v1.1.0) (2022-12-07)


### Features

* add deleteProfileIdentity ([14ebb9b](https://github.com/omneo/omneo-sdk/commit/14ebb9bf9b369fb0a115bb2364e1329d7c5f5d85))

# 1.0.0 (2022-12-07)


### Features

* add semantic-release ([4480bf4](https://github.com/omneo/omneo-sdk/commit/4480bf4218b8d0d276d2946c1aeac26df3ee629d))
