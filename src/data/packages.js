export const CATEGORIES = [
  'All',
  'Web',
  'Data',
  'CLI',
  'Testing',
  'Graphics',
  'Security',
]

export const PACKAGES = [
  {
    name: 'http',
    version: '1.2.0',
    category: 'Web',
    author: 'ChaiMaii',
    license: 'WTFPL',
    downloads: 18420,
    updatedAt: '2 days ago',
    updatedOrder: 1,
    verified: true,
    summary: 'Zero-symbol HTTP client and native server backed by Go net/http.',
    description:
      'Build blazing-fast web servers and make HTTP requests in pure FakeScript without a single bracket, colon, or quote. Compiles directly to Go net/http handlers with zero runtime overhead.',
    tags: ['web', 'server', 'client', 'rest'],
    dependencies: ['text', 'json'],
    versions: [
      { version: '1.2.0', date: '2026-11-20', downloads: 9240 },
      { version: '1.1.0', date: '2026-10-14', downloads: 6180 },
      { version: '1.0.0', date: '2026-09-02', downloads: 3000 },
    ],
    example: `import print
import http

fn main do
    let res be get of http contains say https example com end
    ln of print contains say status end and status of http contains res
end

exec main`,
  },
  {
    name: 'json',
    version: '0.9.4',
    category: 'Data',
    author: 'ChaiMaii',
    license: 'WTFPL',
    downloads: 15910,
    updatedAt: '4 days ago',
    updatedOrder: 2,
    verified: true,
    summary: 'Type-safe JSON encoder and decoder written for zero-symbol FakeScript.',
    description:
      'Parse structured payloads and encode typed FakeScript lists, numbers, flags, and text into JSON strings using plain English accessors.',
    tags: ['json', 'serialization', 'data', 'parser'],
    dependencies: ['text'],
    versions: [
      { version: '0.9.4', date: '2026-11-18', downloads: 8100 },
      { version: '0.9.0', date: '2026-10-28', downloads: 7810 },
    ],
    example: `import print
import json

let raw be say name FakeScript version 3 end
let name be field of json contains raw and say name end
ln of print contains name`,
  },
  {
    name: 'term',
    version: '1.0.2',
    category: 'CLI',
    author: 'ChaiMaii',
    license: 'WTFPL',
    downloads: 12350,
    updatedAt: '1 week ago',
    updatedOrder: 4,
    verified: true,
    summary: 'ANSI colors, spinners, tables, and interactive prompts for FakeScript CLIs.',
    description:
      'Style terminal output with plain-English color helpers, animated progress spinners, and crisp box borders across Windows, Linux, and macOS.',
    tags: ['cli', 'ansi', 'colors', 'terminal'],
    dependencies: ['print', 'time'],
    versions: [
      { version: '1.0.2', date: '2026-11-15', downloads: 7200 },
      { version: '1.0.0', date: '2026-10-01', downloads: 5150 },
    ],
    example: `import term

let styled be pink of term contains say FakeScript ready end
bold of term contains styled`,
  },
  {
    name: 'test',
    version: '1.1.0',
    category: 'Testing',
    author: 'ChaiMaii',
    license: 'WTFPL',
    downloads: 14100,
    updatedAt: '5 days ago',
    updatedOrder: 3,
    verified: true,
    summary: 'Readable zero-symbol unit testing, assertions, and native benchmarks.',
    description:
      'Write clean test suites in pure FakeScript with expressive assertions, colored pass/fail summaries, and microsecond timing benchmarks.',
    tags: ['testing', 'assert', 'benchmark', 'tdd'],
    dependencies: ['print', 'time'],
    versions: [
      { version: '1.1.0', date: '2026-11-17', downloads: 8900 },
      { version: '1.0.0', date: '2026-09-25', downloads: 5200 },
    ],
    example: `import test

fn testmath do
    let x be 2 plus 3 times 4
    equal of test contains x and 14
end

exec testmath`,
  },
  {
    name: 'canvas',
    version: '0.6.1',
    category: 'Graphics',
    author: 'pixelcraft',
    license: 'MIT',
    downloads: 7840,
    updatedAt: '2 weeks ago',
    updatedOrder: 6,
    verified: true,
    summary: '2D software drawing and PNG export powered by Go image stdlib.',
    description:
      'Draw polygons, circles, gradients, and pixel art directly from FakeScript and save crisp PNG images with zero external C libraries.',
    tags: ['graphics', 'png', '2d', 'drawing'],
    dependencies: ['math', 'file'],
    versions: [
      { version: '0.6.1', date: '2026-11-08', downloads: 4920 },
      { version: '0.5.0', date: '2026-09-19', downloads: 2920 },
    ],
    example: `import canvas

let img be create of canvas contains 256 and 256
fill of canvas contains img and say ffaff3 end
save of canvas contains img and say poster png end`,
  },
  {
    name: 'crypto',
    version: '1.0.0',
    category: 'Security',
    author: 'ChaiMaii',
    license: 'WTFPL',
    downloads: 9620,
    updatedAt: '1 week ago',
    updatedOrder: 5,
    verified: true,
    summary: 'SHA-256 hashing, HMAC signatures, and cryptographically secure tokens.',
    description:
      'Safe, constant-time cryptographic primitives wrapping Go crypto stdlib packages with a minimal, misuse-resistant FakeScript API.',
    tags: ['crypto', 'sha256', 'security', 'hashing'],
    dependencies: ['text'],
    versions: [
      { version: '1.0.0', date: '2026-11-12', downloads: 9620 },
    ],
    example: `import print
import crypto

let digest be sha256 of crypto contains say zero symbols end
ln of print contains digest`,
  },
  {
    name: 'sql',
    version: '0.8.0',
    category: 'Data',
    author: 'datasmith',
    license: 'Apache-2.0',
    downloads: 6430,
    updatedAt: '3 weeks ago',
    updatedOrder: 8,
    verified: false,
    summary: 'Typed SQLite query builder expressed in plain English clauses.',
    description:
      'Query local SQLite databases with parameterized, injection-safe statements that compile cleanly alongside your FakeScript binary.',
    tags: ['sqlite', 'database', 'sql', 'storage'],
    dependencies: ['file', 'text'],
    versions: [
      { version: '0.8.0', date: '2026-11-01', downloads: 6430 },
    ],
    example: `import sql

let db be open of sql contains say app db end
exec of sql contains db and say create table notes id num body text end`,
  },
  {
    name: 'dotenv',
    version: '1.0.1',
    category: 'CLI',
    author: 'ChaiMaii',
    license: 'WTFPL',
    downloads: 8910,
    updatedAt: '2 weeks ago',
    updatedOrder: 7,
    verified: true,
    summary: 'Zero-symbol environment variable and config loader for FakeScript apps.',
    description:
      'Read runtime configuration safely with default fallbacks and typed number or flag parsing.',
    tags: ['env', 'config', 'cli'],
    dependencies: ['file', 'text'],
    versions: [
      { version: '1.0.1', date: '2026-11-05', downloads: 5400 },
      { version: '1.0.0', date: '2026-10-10', downloads: 3510 },
    ],
    example: `import print
import dotenv

let port be getnum of dotenv contains say PORT end and 8080
ln of print contains say listening on end and port`,
  },
  {
    name: 'regex',
    version: '0.7.3',
    category: 'Data',
    author: 'wordsmith',
    license: 'MIT',
    downloads: 5190,
    updatedAt: '3 weeks ago',
    updatedOrder: 9,
    verified: false,
    summary: 'Readable pattern matching compiled to linear-time Go RE2 expressions.',
    description:
      'Match words, digits, prefixes, and repeated groups using composable English combinators instead of cryptic regex punctuation.',
    tags: ['regex', 'text', 'matching', 'parser'],
    dependencies: ['text'],
    versions: [
      { version: '0.7.3', date: '2026-10-29', downloads: 5190 },
    ],
    example: `import print
import regex

let ok be digits of regex contains say 2026 end
ln of print contains ok`,
  },
  {
    name: 'game',
    version: '0.4.0',
    category: 'Graphics',
    author: 'arcadefox',
    license: 'WTFPL',
    downloads: 4380,
    updatedAt: '1 month ago',
    updatedOrder: 10,
    verified: false,
    summary: 'Fixed-timestep game loop, 2D vectors, and collision math helpers.',
    description:
      'Kickstart retro terminal or 2D desktop games in FakeScript with deterministic frame timing and bounding-box collision checks.',
    tags: ['gamedev', 'loop', 'math', '2d'],
    dependencies: ['math', 'time'],
    versions: [
      { version: '0.4.0', date: '2026-10-19', downloads: 4380 },
    ],
    example: `import game

let hit be overlap of game contains 10 and 10 and 32 and 32
ln of print contains hit`,
  },
]
