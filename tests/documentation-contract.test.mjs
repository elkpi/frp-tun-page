import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const architecturePages = [
  ['architecture/index.mdx', 'architecture-overview.svg'],
  ['architecture/direct-fallback.mdx', 'direct-fallback.svg'],
  ['architecture/two-site-gateway.mdx', 'two-site-gateway.svg'],
  ['architecture/private-relay.mdx', 'private-relay-hub-spoke.svg'],
];
const configurationPages = [
  'configuration/full-reference.mdx',
  'configuration/minimal-two-site.mdx',
  'configuration/dual-stack-qos.mdx',
  'configuration/openwrt.mdx',
];

for (const [page, diagram] of architecturePages) {
  test(`${page} explains its local topology diagram`, () => {
    const pagePath = path.join(root, 'src/content/docs', page);
    assert.equal(existsSync(pagePath), true, `${page} must exist`);

    const content = readFileSync(pagePath, 'utf8');
    assert.match(content, new RegExp(`!\\[[^\\]]+\\]\\([^)]*${diagram}\\)`));
    assert.match(content, /适用版本：技术预览/);
  });
}

const englishArchitecturePages = [
  ['en/architecture/index.mdx', 'architecture-overview-en.svg'],
  ['en/architecture/direct-fallback.mdx', 'direct-fallback-en.svg'],
  ['en/architecture/two-site-gateway.mdx', 'two-site-gateway-en.svg'],
  ['en/architecture/private-relay.mdx', 'private-relay-hub-spoke-en.svg'],
];

for (const [page, diagram] of englishArchitecturePages) {
  test(`${page} explains its local topology diagram`, () => {
    const pagePath = path.join(root, 'src/content/docs', page);
    assert.equal(existsSync(pagePath), true, `${page} must exist`);

    const content = readFileSync(pagePath, 'utf8');
    assert.match(content, new RegExp(`!\\[[^\\]]+\\]\\([^)]*${diagram}\\)`));
    assert.match(content, /Applicable version: technical preview/i);
  });
}

for (const page of configurationPages) {
  test(`${page} preserves preview and safe-example boundaries`, () => {
    const pagePath = path.join(root, 'src/content/docs', page);
    assert.equal(existsSync(pagePath), true, `${page} must exist`);

    const content = readFileSync(pagePath, 'utf8');
    assert.match(content, /适用版本：技术预览/);
    assert.match(content, /REPLACE_WITH_/);
  });
}

test('all documentation pages have an English counterpart', () => {
  const expectedEnglishPages = [
    'en/index.mdx',
    'en/getting-started/index.mdx',
    'en/architecture/index.mdx',
    'en/architecture/direct-fallback.mdx',
    'en/architecture/two-site-gateway.mdx',
    'en/architecture/private-relay.mdx',
    'en/configuration/index.mdx',
    'en/configuration/full-reference.mdx',
    'en/configuration/minimal-two-site.mdx',
    'en/configuration/dual-stack-qos.mdx',
    'en/configuration/openwrt.mdx',
    'en/operations/index.mdx',
    'en/operations/cli-reference.mdx',
    'en/operations/upgrade-rollback.mdx',
    'en/operations/troubleshooting.mdx',
    'en/security/index.mdx',
    'en/security/privacy.mdx',
    'en/security/support-and-disclosure.mdx',
    'en/releases/index.mdx',
    'en/releases/v0.5.1.mdx',
    'en/releases/v0.5.2.mdx',
    'en/releases/v0.5.3.mdx',
    'en/releases/v0.5.4.mdx',
    'en/releases/v0.5.5.mdx',
    'en/releases/v0.5.6.mdx',
    'en/releases/v0.5.7.mdx',
    'en/releases/v0.5.8.mdx',
    'en/releases/v0.5.9.mdx',
    'en/releases/v0.5.10.mdx',
    'en/releases/v0.5.11.mdx',
    'en/releases/v0.5.12.mdx',
    'en/releases/v0.5.13.mdx',
    'en/releases/v0.5.14.mdx',
    'en/releases/v0.5.15.mdx',
    'en/releases/v0.5.16.mdx',
    'en/releases/v0.5.17.mdx',
    'en/releases/v0.5.18.mdx',
    'en/releases/v0.5.19.mdx',
    'en/releases/v0.6.0.mdx',
  ];

  for (const page of expectedEnglishPages) {
    assert.equal(existsSync(path.join(root, 'src/content/docs', page)), true, `${page} must exist`);
  }
});

test('v0.5.11 release notes expose the official release metadata and benchmark caveats', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.11.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.11.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.11 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.11 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.11$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /1400B[^\n]*22\.9%/);
    assert.match(content, /3\.1[^\n]*57%/);
    assert.match(content, /-9\.2%[^\n]*-10\.1%[^\n]*(?:作废|invalidated|withdrawn|void)/i);
  }
  assert.match(chinese, /2026 年 11 月 15 日/);
  assert.match(english, /November 15, 2026/);
  assert.match(chinese, /^slug: releases\/v0\.5\.11$/m);
  assert.match(english, /^slug: en\/releases\/v0\.5\.11$/m);
});

test('v0.5.12 release notes keep batch receive as the default and refuse a performance claim', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.12.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.12.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.12 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.12 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.12$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /sendmmsg/);
    assert.match(content, /recvmmsg/);
    assert.match(content, /3d33430214af45958255a1112ac720a4fe20eeb60de4dda03fc92463b96cf62d/);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
    assert.match(content, /10%/);
  }
  assert.match(chinese, /2026 年 11 月 15 日/);
  assert.match(english, /November 15, 2026/);
  assert.match(chinese, /^slug: releases\/v0\.5\.12$/m);
  assert.match(english, /^slug: en\/releases\/v0\.5\.12$/m);
  assert.match(chinese, /生产默认仍是批量接收/);
  assert.match(chinese, /没有切换到小包接收模式/);
  assert.match(chinese, /不宣称稳定性能收益/);
  assert.match(chinese, /诊断样本/);
  assert.match(english, /still defaults to batch receive/);
  assert.match(english, /does not switch on small-packet receive mode/);
  assert.match(english, /does not claim a stable performance gain/);
  assert.match(english, /diagnostic only/);
});

test('v0.5.13 release notes keep batch receive and treat 9.42% as below the threshold', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.13.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.13.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.13 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.13 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.13$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /9\.42%/);
    assert.match(content, /10%/);
    assert.match(content, /35166ebd6d111358b57b6dc6aaf4dafa0f97d587b98130fbd0f55d41783fd748/);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
    assert.match(content, /rx\/1400B/);
  }
  assert.match(chinese, /2026 年 11 月 16 日/);
  assert.match(english, /November 16, 2026/);
  assert.match(chinese, /^slug: releases\/v0\.5\.13$/m);
  assert.match(english, /^slug: en\/releases\/v0\.5\.13$/m);
  assert.match(chinese, /生产默认仍是批量接收/);
  assert.match(chinese, /没有切换到小包接收模式/);
  assert.match(chinese, /不宣称稳定性能收益/);
  assert.match(english, /still defaults to batch receive/);
  assert.match(english, /does not switch on small-packet receive mode/);
  assert.match(english, /does not claim a stable performance gain/);
});

test('v0.5.14 release notes hand ciphertext in-process and keep fixture gains below the threshold', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.14.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.14.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.14 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.14 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.14$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /GOMAXPROCS=2/);
    assert.match(content, /1024/);
    assert.match(content, /[−-]27\.7%/);
    assert.match(content, /[−-]11\.8%/);
    assert.match(content, /[−-]30\.2%/);
    assert.match(content, /[−-]17\.1%/);
    assert.match(content, /0f36d37fae85f7732455a9a4be9fba3d8ed6045c8ca387b1a4692ea3b53cd081/);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
    assert.match(content, /peer/);
  }
  assert.match(chinese, /2026 年 11 月 18 日/);
  assert.match(english, /November 18, 2026/);
  assert.match(chinese, /^slug: releases\/v0\.5\.14$/m);
  assert.match(english, /^slug: en\/releases\/v0\.5\.14$/m);
  assert.match(chinese, /loopback UDP/);
  assert.match(chinese, /进程内按 peer 队列/);
  assert.match(chinese, /不构成默认路径已通过生产接线样本门槛的证明/);
  assert.match(english, /in-process per-peer queues/);
  assert.match(english, /do not prove the default path passed a production-wiring sample threshold/);
});


test('v0.5.15 release notes document tun-quic, interoperability, and the checksum manifest', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.15.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.15.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.15 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.15 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.15$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /tun-quic/);
    assert.match(content, /wg-quic/);
    assert.match(content, /preview1[–-]preview5/);
    assert.match(content, /8f52ed5742cba51f1097fd6aecf35371072a6edfe5d318e92a173ac05701a0b9/);
    assert.match(content, /e17b696281f93c1948548302adb71a0f1a060ed12fcd26e172a95b7938f856f3/);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
  }
  assert.match(chinese, /2026 年 11 月 21 日/);
  assert.match(english, /November 21, 2026/);
  assert.match(chinese, /^slug: releases\/v0\.5\.15$/m);
  assert.match(english, /^slug: en\/releases\/v0\.5\.15$/m);
  assert.match(chinese, /两端必须同时升级到 v0\.5\.15 才能互通/);
  assert.match(english, /Both ends must upgrade to v0\.5\.15 to interoperate/);
  assert.match(chinese, /默认数据面仍为 wg-quic/);
  assert.match(english, /default data plane remains wg-quic/);
  assert.match(chinese, /不宣称性能收益或更低的资源占用/);
  assert.match(english, /claims neither performance gains nor lower resource usage/);
});

test('v0.5.16 release notes cover auto plane, explicit sync_port, and verification boundaries', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.16.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.16.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.16 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.16 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  const digests = [
    'a1b6776ce2d0963c3407c528ba1a479bff6dd2e7f4740eb708530f89264d38f4',
    '762ef75ef8d775a01eb33b6fc70f597d8f0dff33365ae54e4ed5e1015b40b51e',
    '228a25d88f297e610c273aa3b6ac5a9e5740bc4793bb0a280ac87ecff6e88632',
    'c6f7778be42fbb46a71cbc4ff931d1143627c48218beb026ca032be075d74089',
    '5164e186e515a8fc398cdafc41cbbd585b35bc6f9ae02a2fc72308135d4f5949',
    '6162c23f8cbad83df64ba1194a8aeab314817d87ba6a6418ee6209b00947338a',
  ];
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.16$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /site\.data_plane = "auto"/);
    assert.match(content, /hub_unencrypted/);
    assert.match(content, /frp-tun pin/);
    assert.match(content, /sync_port/);
    assert.match(content, /51830/);
    assert.match(content, /checksums\.txt/);
    for (const digest of digests) {
      assert.match(content, new RegExp(digest));
    }
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
  }
  assert.match(chinese, /^slug: releases\/v0\.5\.16$/m);
  assert.match(chinese, /2026 年 11 月 22 日/);
  assert.match(chinese, /不宣称性能收益/);
  assert.match(chinese, /显式配置相同的 sync_port|两端.*显式.*sync_port/);
  assert.match(english, /^slug: en\/releases\/v0\.5\.16$/m);
  assert.match(english, /November 22, 2026/);
  assert.match(english, /claims neither performance gains nor lower resource usage/);
  assert.match(english, /both ends.*explicitly.*sync_port/i);
});

test('v0.5.17 release notes document MTU negotiation, port drift, and verification boundaries', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.17.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.17.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.17 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.17 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  const digests = [
    'be5593a269f2f0c5f722a4a8889e9589d8ec3910f3414063394edb54dd3fa82f',
    '668d54744a99c3ab57cffb88784b68086dde6dc77441ad4101e0c5770b3b4562',
    'fc5cf79ba27640e2db8d66b6771bda0d7e1418402587d680267485405b1a949d',
    'de7fdbe2043ea81710934c03f9054888dc79202ee030fb1d69adeed861c4bcc1',
    '5d094698833eee8f39b860c05977b9b97f7c7cc9f0883451c4a1f79289f6fc13',
    '8252448531b2b23ec2b04f97d8d0e512dfba0531c49e6f2d6652d06eccfc8ce5',
  ];
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.17$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /effective_mtu/);
    assert.match(content, /mtu_source/);
    assert.match(content, /mtu_advertise/);
    assert.match(content, /listen_port_drifts_24h/);
    assert.match(content, /listen_port_range/);
    assert.match(content, /1420/);
    assert.match(content, /1360/);
    assert.match(content, /1280/);
    assert.match(content, /5 分钟|5 minutes/);
    assert.match(content, /checksums\.txt/);
    for (const digest of digests) {
      assert.match(content, new RegExp(digest));
    }
    assert.match(content, /frp-tun-page\/releases\/download\/v0\.5\.17\//);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
  }
  assert.match(chinese, /^slug: releases\/v0\.5\.17$/m);
  assert.match(chinese, /2026 年 11 月 24 日/);
  assert.match(chinese, /只降不升/);
  assert.match(chinese, /网络完全不通/);
  assert.match(chinese, /不宣称性能收益/);
  assert.match(chinese, /真机端口封禁.*未验证/);
  assert.match(english, /^slug: en\/releases\/v0\.5\.17$/m);
  assert.match(english, /November 24, 2026/);
  assert.match(english, /lower only/i);
  assert.match(english, /no path confirmation/i);
  assert.match(english, /claims neither performance gains/i);
  assert.match(english, /real-device port blocking.*not verified/i);
});

test('v0.5.18 release notes document dynamic IPv6 prefix recovery, IPv4-only drift, and verification boundaries', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.18.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.18.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.18 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.18 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  const digests = [
    'e471a39893967494b4021f2da59b1ef2cdaa0612c580d6acf052c836e4c31fd7',
    '7cb9da9af01a1ce6b76be87a332c9d1d4d0025370a8c4de1d1536726c45673e8',
    '9f04b3c77ebb4236201c7d3ab48bd730f5f7892abc055ef347eb0ac2f7849d79',
    '87144c8ffd9ecab8f43aa06b392aa81dc870e238ce90c3850a69d6e573925882',
    'cf478e0762a722aed9f2f2962494957c2f1b548b5edb8c3816c4868d32f9c63d',
    'd365b5d94bac2b35109662e452af21276e245cad2c483306236b9229fc986241',
  ];
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.18$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /prefix_changed/);
    assert.match(content, /GraceEndpoints/);
    assert.match(content, /NetworkEpoch/);
    assert.match(content, /120 秒|120[- ]second/);
    assert.match(content, /60 秒|60[- ]second/);
    assert.match(content, /listen_port_drift_quota/);
    assert.match(content, /listen_port_next_drift_at/);
    assert.match(content, /DirectIPv4Failures/);
    assert.match(content, /DirectIPv4FirstFailure/);
    assert.match(content, /DirectIPv4ResultSeq/);
    assert.match(content, /local ipv6:/);
    assert.match(content, /IPV6_FREEBIND/);
    assert.match(content, /checksums\.txt/);
    for (const digest of digests) {
      assert.match(content, new RegExp(digest));
    }
    assert.match(content, /frp-tun-page\/releases\/download\/v0\.5\.18\//);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
  }
  assert.match(chinese, /^slug: releases\/v0\.5\.18$/m);
  assert.match(chinese, /2026 年 12 月 26 日/);
  assert.match(chinese, /只统计 IPv4 直连失败/);
  assert.match(chinese, /不新增配置项/);
  assert.match(chinese, /不宣称性能收益/);
  assert.match(chinese, /真机.*未验证/);
  assert.match(chinese, /重复 100 次/);
  assert.match(english, /^slug: en\/releases\/v0\.5\.18$/m);
  assert.match(english, /December 26, 2026/);
  assert.match(english, /IPv4 direct failures only|counts only IPv4 direct failures/i);
  assert.match(english, /no new configuration/i);
  assert.match(english, /claims neither performance gains/i);
  assert.match(english, /real-device.*not verified/i);
  assert.match(english, /100 times/i);
});

test('v0.5.19 release notes document idle QUIC MTU wakeup, session stability, and verification boundaries', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.5.19.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.5.19.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.5.19 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.5.19 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  const digests = [
    'c1f800311b81780e73c38aa420d86148711c135eeee11b4e9c6e9f9289c6f23e',
    'b6b0ab82f913b03f725a8e511a565ffe3ea6b88d06c89e78db56ad3a82a050e7',
    '5714389992ad002c80a3d58cb26df8bfad88b77972f1206d8d495f959d4a86aa',
    '41c13fe2ac15d02b86425c8faa15ace352097ae454e1561d9c8e16b8297e8dd0',
    '2aa36d28522cdfd64b724a14d9bd120f97cd2dd3d3def422603037c0157b0752',
    '94463bbaec1b8ed0d3c77daac0a201db30c807632badbcaed2d5e44573f12793',
  ];
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.5\.19$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /QUIC/);
    assert.match(content, /MTU/);
    assert.match(content, /DPLPMTUD/);
    assert.match(content, /IPv4/);
    assert.match(content, /会话|session/i);
    assert.match(content, /丢包|packet loss/i);
    assert.match(content, /候选|candidate/i);
    assert.match(content, /checksums\.txt/);
    for (const digest of digests) {
      assert.match(content, new RegExp(digest));
    }
    assert.match(content, /frp-tun-page\/releases\/download\/v0\.5\.19\//);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
  }
  assert.match(chinese, /^slug: releases\/v0\.5\.19$/m);
  assert.match(chinese, /2026 年 12 月 28 日/);
  assert.match(chinese, /不新增配置项/);
  assert.match(chinese, /不宣称性能收益/);
  assert.match(chinese, /双机.*观察|测试环境.*观察/);
  assert.match(chinese, /非零.*SO_MARK.*未验证/);
  assert.match(english, /^slug: en\/releases\/v0\.5\.19$/m);
  assert.match(english, /December 28, 2026/);
  assert.match(english, /no new configuration/i);
  assert.match(english, /claims neither performance gains/i);
  assert.match(english, /two-device|test environment/i);
  assert.match(english, /nonzero.*SO_MARK.*not verified/i);
});

test('v0.6.0 release notes document operational stability, observability, and verification boundaries', () => {
  const chinesePath = path.join(root, 'src/content/docs/releases/v0.6.0.mdx');
  const englishPath = path.join(root, 'src/content/docs/en/releases/v0.6.0.mdx');
  assert.equal(existsSync(chinesePath), true, 'Chinese v0.6.0 release notes must exist');
  assert.equal(existsSync(englishPath), true, 'English v0.6.0 release notes must exist');

  const chinese = readFileSync(chinesePath, 'utf8');
  const english = readFileSync(englishPath, 'utf8');
  const digests = [
    '6b54660b32415f3e2a8cef6aabca96818e541a9aa84cb3e10aad57fdd23de0a6',
    '634f169c9b4f1f8c980a9a329adb0de758d6ea868075fa920fcd9a9b9d29fe95',
    'ab732ebcc59427a998d68702ba51c0d65d1567135107d67e8b6a26e71ee45c97',
    'f1335e46efef13fe62af6eea817b8e3dd4c59644e3bcf34174eeb2ba1c859155',
    '300634889f6c5198557525cdcfb0beb05362d87c0fcb70a915ce9125d723f6db',
    'fc72bb85d3ad82f67ff86aa0d5935b22c727810a47e4029183bceb691a9db1cb',
  ];
  for (const content of [chinese, english]) {
    assert.match(content, /^version: v0\.6\.0$/m);
    assert.match(content, /^status: release$/m);
    assert.match(content, /^published: true$/m);
    assert.match(content, /MTU/);
    assert.match(content, /ip_traffic/);
    assert.match(content, /ip_rejects/);
    assert.match(content, /RecoveryProgress/);
    assert.match(content, /checksums\.txt/);
    for (const digest of digests) {
      assert.match(content, new RegExp(digest));
    }
    assert.match(content, /frp-tun-page\/releases\/download\/v0\.6\.0\//);
    assert.match(content, /128MB RAM \/ 32MB Flash/);
    assert.match(content, /64MB\/16MB/);
  }
  assert.match(chinese, /^slug: releases\/v0\.6\.0$/m);
  assert.match(chinese, /2027 年 1 月 1 日/);
  assert.match(chinese, /不新增配置项/);
  assert.match(chinese, /不宣称性能收益/);
  assert.match(chinese, /双机.*观察|测试环境.*观察/);
  assert.match(chinese, /非零.*SO_MARK.*未验证/);
  assert.match(english, /^slug: en\/releases\/v0\.6\.0$/m);
  assert.match(english, /January 1, 2027/);
  assert.match(english, /no new configuration/i);
  assert.match(english, /claims neither performance gains/i);
  assert.match(english, /two-device|test environment/i);
  assert.match(english, /nonzero.*SO_MARK.*not verified/i);
});

test('current release links point to v0.5.19 in both locales', () => {
  const pages = [
    ['index.mdx', '/releases/v0.5.19/'],
    ['en/index.mdx', '/en/releases/v0.5.19/'],
    ['releases/index.mdx', '/releases/v0.5.19/'],
    ['en/releases/index.mdx', '/en/releases/v0.5.19/'],
    ['configuration/openwrt.mdx', '/releases/v0.5.19/'],
    ['en/configuration/openwrt.mdx', '/en/releases/v0.5.19/'],
  ];

  for (const [page, currentReleasePath] of pages) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, new RegExp(currentReleasePath.replaceAll('/', '\\/')),
      `${page} must link to ${currentReleasePath}`);
    if (page.endsWith('configuration/openwrt.mdx')) {
      assert.match(content, /frp-tun_v0\.5\.19_/,
        `${page} must use v0.5.19 binary names`);
    }
  }

  const chineseIndex = readFileSync(path.join(root, 'src/content/docs/releases/index.mdx'), 'utf8');
  const englishIndex = readFileSync(path.join(root, 'src/content/docs/en/releases/index.mdx'), 'utf8');
  assert.match(chineseIndex, /v0\.5\.19 \(当前稳定版本\)/);
  assert.match(englishIndex, /v0\.5\.19 \(Current Stable Release\)/);
  assert.doesNotMatch(chineseIndex, /v0\.5\.18 \(当前稳定版本\)/);
  assert.doesNotMatch(englishIndex, /v0\.5\.18 \(Current Stable Release\)/);
});

test('v0.5.17 example, fields, and status observability are documented in both locales', () => {
  for (const page of ['configuration/full-reference.mdx', 'en/configuration/full-reference.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /listen_port_range = "53000-53999"/, `${page} must show the drift range`);
    assert.match(content, /mtu = 1420/, `${page} must show the MTU default`);
    assert.match(content, /协商.*优先|negotiation.*takes precedence/i, `${page} must state negotiation precedence`);
    assert.match(content, /30 分钟|30 minutes/, `${page} must state the drift interval`);
    assert.match(content, /24 小时.*5 次|five.*24 hours|24 hours.*five/i, `${page} must state the 24-hour cap`);
  }

  for (const page of ['configuration/minimal-two-site.mdx', 'en/configuration/minimal-two-site.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /mtu = 1420/, `${page} must show site A MTU 1420`);
    assert.match(content, /mtu = 1360/, `${page} must show site B MTU 1360`);
    assert.match(content, /listen_port_range = "53000-53999"/, `${page} must show the optional drift range`);
    assert.match(content, /120 秒|120 seconds/, `${page} must state the old-port retention`);
  }

  for (const page of ['operations/cli-reference.mdx', 'en/operations/cli-reference.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    for (const field of ['effective_mtu', 'mtu_source', 'mtu_advertise', 'suggested_mtu', 'listen_port_drifts_24h', 'ListenPort', 'LocalEndpoint']) {
      assert.match(content, new RegExp(field), `${page} must document ${field}`);
    }
    assert.match(content, /活动会话.*实际|actual port.*active session/i, `${page} must state that ports come from the active session`);
    assert.match(content, /无活动会话.*回退|falls back to the configured port/i, `${page} must state the configured-port fallback`);
  }
});

test('v0.5.18 IPv6 recovery, drift quota, and status observability are documented in both locales', () => {
  for (const page of ['configuration/full-reference.mdx', 'en/configuration/full-reference.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /字段字典对齐 v0\.5\.18|field dictionary aligned with v0\.5\.18/i, `${page} must align the field dictionary with v0.5.18`);
    assert.match(content, /只统计 IPv4|only IPv4 direct|IPv4-only/i, `${page} must state that drift counts only IPv4 direct failures`);
    assert.match(content, /60 秒|60[- ]second/, `${page} must state the lifetime tolerance`);
    assert.match(content, /120 秒|120[- ]second/, `${page} must state the grace period`);
    assert.match(content, /不控制 P2P|does not control P2P/i, `${page} must state that ipv6.enabled does not control P2P discovery`);
    assert.match(content, /prefix_changed/, `${page} must mention prefix_changed`);
    assert.match(content, /local ipv6:/, `${page} must mention the doctor local ipv6 line`);
  }

  for (const page of ['configuration/minimal-two-site.mdx', 'en/configuration/minimal-two-site.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /只统计 IPv4|only IPv4 direct|IPv4-only/i, `${page} must state that drift counts only IPv4 direct failures`);
  }

  for (const page of ['configuration/dual-stack-qos.mdx', 'en/configuration/dual-stack-qos.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /GUA/, `${page} must mention GUA-based P2P candidate discovery`);
    assert.match(content, /120 秒|120[- ]second/, `${page} must state the 120-second grace period`);
    assert.match(content, /prefix_changed/, `${page} must mention prefix_changed`);
  }

  for (const page of ['operations/cli-reference.mdx', 'en/operations/cli-reference.mdx']) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    for (const field of [
      'listen_port_drift_quota',
      'listen_port_next_drift_at',
      'DirectIPv4Failures',
      'DirectIPv4FirstFailure',
      'DirectIPv4ResultSeq',
      'GraceEndpoints',
      'LastReason',
      'LastChanged',
      'NetworkEpoch',
      'local ipv6:',
    ]) {
      assert.match(content, new RegExp(field), `${page} must document ${field}`);
    }
    assert.match(content, /prefix_changed/, `${page} must mention prefix_changed`);
    assert.match(content, /只统计 IPv4|only IPv4 direct|IPv4-only/i, `${page} must state that drift counts only IPv4 direct failures`);
  }
});

test('v0.5.16 auto plane and pin are documented in both locales', () => {
  const cliPages = [
    'operations/cli-reference.mdx',
    'en/operations/cli-reference.mdx',
  ];
  for (const page of cliPages) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /frp-tun pin/, `${page} must document frp-tun pin`);
    assert.match(content, /--peer/, `${page} must document --peer`);
    assert.match(content, /--target/, `${page} must document --target`);
    assert.match(content, /data_plane = "auto"/, `${page} must document the auto data plane`);
  }

  const fullReferencePages = [
    'configuration/full-reference.mdx',
    'en/configuration/full-reference.mdx',
  ];
  for (const page of fullReferencePages) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /data_plane = "auto"/, `${page} must document data_plane`);
    assert.match(content, /hub_unencrypted = false/, `${page} must document hub_unencrypted`);
    assert.match(content, /按站点对.*派生|per.site.pair.*derivation/i, `${page} must document the new sync_port default`);
  }

  const scenarioPages = [
    'configuration/minimal-two-site.mdx',
    'en/configuration/minimal-two-site.mdx',
  ];
  for (const page of scenarioPages) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /data_plane = "auto"/, `${page} must include an auto scenario`);
    assert.match(content, /hub_unencrypted = true/, `${page} must include a cleartext Hub scenario`);
    assert.match(content, /hubs = \[/, `${page} must show private_relay.hubs`);
    assert.match(content, /data_plane = "tun-quic"/, `${page} must include a tun-quic scenario`);
    assert.match(content, /allow_relay = false/, `${page} must disable relay in the tun-quic scenario`);
  }
});

test('full reference documents mtu_adjust and disable_print_color in both locales', () => {
  const pages = [
    ['configuration/full-reference.mdx', '不改运行配置', '受控提交'],
    ['en/configuration/full-reference.mdx', 'does not change the running configuration', 'controlled commit'],
  ];

  for (const [page, suggestBoundary, autoBoundary] of pages) {
    const content = readFileSync(path.join(root, 'src/content/docs', page), 'utf8');
    assert.match(content, /mtu_adjust = "suggest"/, `${page} must show the mtu_adjust default`);
    assert.match(content, /disable_print_color = false/, `${page} must show disable_print_color`);
    assert.match(content, /1404[^\n]*1360/, `${page} must keep the MTU suggestion example`);
    assert.match(content, /10 分钟|10 minutes/, `${page} must state the stability window`);
    assert.match(content, /30 分钟|30 minutes/, `${page} must state the auto cooldown`);
    assert.match(content, new RegExp(suggestBoundary), `${page} must say suggest does not apply`);
    assert.match(content, new RegExp(autoBoundary), `${page} must say auto is a controlled commit`);
    assert.match(content, /"off"|`off`/, `${page} must document off`);
  }
});

test('sidebar configuration translates all custom Chinese labels for English', () => {
  const config = readFileSync(path.join(root, 'astro.config.mjs'), 'utf8');
  const englishLabels = [
    'Get started',
    'Project overview',
    'Architecture',
    'Architecture overview',
    'P2P & relay fallback',
    'Two-site gateway',
    'Private relay hub',
    'Configuration',
    'Configuration overview',
    'Full configuration reference',
    'Minimal two-site configuration',
    'Dual-stack & QoS configuration',
    'OpenWrt notes',
    'Operations & security',
    'CLI reference',
    'Upgrade & rollback',
    'Troubleshooting',
    'Security boundaries',
    'Privacy policy',
    'Security disclosure & support',
    'Release notes',
  ];

  for (const label of englishLabels) {
    assert.match(config, new RegExp(`translations: \\{ en: '${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}' \\}`));
  }
});
