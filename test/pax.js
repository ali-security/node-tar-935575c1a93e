'use strict'
const t = require('tap')
const Pax = require('../lib/pax.js')

t.test('create a pax', t => {
  const p = new Pax({
    atime: new Date('1979-07-01T19:10:00.000Z'),
    ctime: new Date('1979-07-01T19:10:00.000Z'),
    mtime: new Date('1979-07-01T19:10:00.000Z'),
    gid: 20,
    gname: 'staff',
    uid: 24561,
    uname: 'isaacs',
    path: 'foo.txt',
    size: 100,
    dev: 123456,
    ino: 7890,
    nlink: 1,
  })

  // console.log(p.encode().toString('hex').split('').reduce((s,c)=>{if(s[s.length-1].length<64)s[s.length-1]+=c;else s.push(c);return s},['']))

  const buf = Buffer.from(
    // pax entry header
    '5061784865616465722f666f6f2e747874000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000030303036343420003035373736312000303030303234200030303030' +
    '3030303330342000323136373231373631302000303136373332200078000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0075737461720030306973616163730000000000000000000000000000000000' +
    '0000000000000000007374616666000000000000000000000000000000000000' +
    '0000000000000000003030303030302000303030303030200000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000032313637' +
    '3231373631302000323136373231373631302000000000000000000000000000' +

    // entry body
    '313620706174683d666f6f2e7478740a3139206374696d653d32393937303432' +
    '30300a3139206174696d653d3239393730343230300a323120534348494c592e' +
    '6465763d3132333435360a313920534348494c592e696e6f3d373839300a3138' +
    '20534348494c592e6e6c696e6b3d310a39206769643d32300a313520676e616d' +
    '653d73746166660a3139206d74696d653d3239393730343230300a3132207369' +
    '7a653d3130300a3133207569643d32343536310a313620756e616d653d697361' +
    '6163730a00000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000',
    'hex')

  const actual = p.encode()
  t.equal(actual.toString('hex'), buf.toString('hex'))
  t.end()
})

t.test('null pax', t => {
  const p = new Pax({})
  t.equal(p.encode(), null)
  t.end()
})

t.test('tiny pax', t => {
  // weird to have a global setting a path.  Maybe this should be
  // an error?
  const p = new Pax({ path: 'ab' }, true)
  const actual = p.encode()
  // console.log(actual.toString('hex').split('').reduce((s,c)=>{if(s[s.length-1].length<64)s[s.length-1]+=c;else s.push(c);return s},['']))
  // return Promise.resolve()

  const buf = Buffer.from(
    // header
    '5061784865616465722f61620000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000030303036343420000000000000000000000000000000000030303030' +
    '3030303031332000000000000000000000000000303037303534200067000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0075737461720030300000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000003030303030302000303030303030200000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +

    // body
    // note that a 2-char path is 11, but a 1 char path is 9, because
    // adding the second char bumps the n to 10, which adds 1, which
    // means it has to be 11.
    // a 1-char path COULD be encoded as EITHER "10 path=x\n", or as
    // "9 path=x\n", and it'd be true either way.
    '313120706174683d61620a000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000' +
    '0000000000000000000000000000000000000000000000000000000000000000',
    'hex')

  t.equal(actual.toString('hex'), buf.toString('hex'))

  t.end()
})

t.test('parse', t => {
  t.same(Pax.parse('11 path=ab\n', { uid: 24561 }, true), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: null,
    gname: null,
    linkpath: null,
    mtime: null,
    path: 'ab',
    size: null,
    uid: 24561,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: true,
  })

  t.same(Pax.parse('11 path=ab\n', null, false), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: null,
    gname: null,
    linkpath: null,
    mtime: null,
    path: 'ab',
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })

  t.same(Pax.parse('9 gid=20\n9 path=x\n', null, false), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: 20,
    gname: null,
    linkpath: null,
    mtime: null,
    path: 'x',
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })

  t.same(Pax.parse('9 gid=20\n9 path=x\n', null, false), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: 20,
    gname: null,
    linkpath: null,
    mtime: null,
    path: 'x',
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })

  // test that null just safely terminates the value
  t.same(Pax.parse('12 path=x\0y\n'), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: null,
    gname: null,
    linkpath: null,
    mtime: null,
    path: 'x',
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })

  t.same(Pax.parse('20 mtime=1491436800\n', null, false), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: null,
    gname: null,
    linkpath: null,
    mtime: new Date('2017-04-06'),
    path: null,
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })

  const breaky =
    '93 NODETAR.package.readme=karma-moment\n' +
    '=================\n' +
    '\n' +
    'Karma plugin for Moment framework\n' +
    '\n'

  const noKey = '10 =pathx\n'

  t.same(Pax.parse(breaky + '9 gid=20\n10 path=x\n' + noKey, null, false), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: 20,
    gname: null,
    linkpath: null,
    mtime: null,
    path: 'x',
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })

  t.end()
})

t.test('no negative size', t => {
  t.same(Pax.parse('14 size=-1000\n'), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: null,
    gname: null,
    linkpath: null,
    mtime: null,
    path: null,
    size: null,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })
  t.same(Pax.parse('13 size=1000\n'), {
    atime: null,
    charset: null,
    comment: null,
    ctime: null,
    gid: null,
    gname: null,
    linkpath: null,
    mtime: null,
    path: null,
    size: 1000,
    uid: null,
    uname: null,
    dev: null,
    ino: null,
    nlink: null,
    global: false,
  })
  t.end()
})

t.test('string fields stay string', t => {
  t.same(
    Pax.parse(
      '14 path=12345\n18 linkpath=54321\n13 WAT=12345\n15 ctime=12345\n',
    ),
    {
      atime: null,
      charset: null,
      comment: null,
      ctime: new Date('1970-01-01T03:25:45.000Z'),
      gid: null,
      gname: null,
      linkpath: '54321',
      mtime: null,
      path: '12345',
      size: null,
      uid: null,
      uname: null,
      dev: null,
      ino: null,
      nlink: null,
      global: false,
    },
  )
  t.end()
})

t.test('no non-finite or unsafe size', t => {
  for (const v of [
    'Infinity',
    '1e400',
    '9'.repeat(400),
    '9007199254740993',
    'NaN',
    '1.5',
  ]) {
    const rec = `size=${v}\n`
    let len = rec.length + 2
    while (String(len).length + 1 + rec.length !== len) {
      len = String(len).length + 1 + rec.length
    }
    t.equal(Pax.parse(`${len} ${rec}`).size, null, v)
  }
  t.equal(Pax.parse('13 size=1000\n').size, 1000)
  t.end()
})

t.test('records are framed by their length', t => {
  const rec = (k, v) => {
    const tail = ` ${k}=${v}\n`
    let n = Buffer.byteLength(tail) + 1
    while (String(n).length + Buffer.byteLength(tail) !== n) {
      n = String(n).length + Buffer.byteLength(tail)
    }
    return n + tail
  }

  // a newline in a value does not start a new record
  const forged = Pax.parse(rec('comment', 'x\n24 path=forged-name.txt'))
  t.equal(forged.comment, 'x\n24 path=forged-name.txt')
  t.equal(forged.path, null)

  // a path with a newline survives encode and parse
  const path = '\u00e9\n21 path=package.json\n'
  t.equal(Pax.parse(new Pax({ path }).encodeBody()).path, path)

  // stop at the first malformed record
  for (const [name, body] of [
    ['no length', 'path=a\n'],
    ['no space after the length', '9xpath=a\n'],
    ['zero length', '0 path=a\n'],
    ['length too long', '99 path=a\n'],
    ['length too short', '3 path=a\n'],
    ['no newline at the end of the record', '9 path=ab'],
  ]) {
    const parsed = Pax.parse(rec('comment', 'ok') + body + rec('path', 'later'))
    t.equal(parsed.comment, 'ok', name)
    t.equal(parsed.path, null, name)
  }

  // a NUL ends a value, also before a line break
  for (const br of ['\n', '\r', '\u2028', '\u2029']) {
    t.equal(Pax.parse(rec('path', `a\0b${br}c\0d`)).path, 'a',
      `U+${br.charCodeAt(0).toString(16)}`)
  }
  t.end()
})

t.test('numbers are decimal digits only', t => {
  const rec = s => {
    let len = s.length + 2
    while (String(len).length + 1 + s.length !== len) {
      len = String(len).length + 1 + s.length
    }
    return `${len} ${s}`
  }

  // a leading zero is still a decimal number
  t.equal(Pax.parse(rec('size=0512\n')).size, 512)
  t.equal(Pax.parse(rec('uid=0077\n')).uid, 77)

  for (const k of ['uid', 'gid', 'dev', 'ino', 'nlink']) {
    const field = k === 'uid' || k === 'gid' ? k : `SCHILY.${k}`
    t.equal(Pax.parse(rec(`${field}=1234\n`))[k], 1234, k)
    for (const v of [
      'Infinity',
      '1e30',
      '9'.repeat(400),
      '-5',
      '1.5',
      'abc',
      '0x10',
    ]) {
      t.equal(Pax.parse(rec(`${field}=${v}\n`))[k], null, `${k}=${v}`)
    }
  }
  t.end()
})

t.test('ignore a time that is not a number', t => {
  for (const k of ['atime', 'mtime', 'ctime']) {
    const s = `${k}=abc\n`
    t.equal(Pax.parse(`${s.length + 3} ${s}`)[k], null, k)
  }
  t.same(Pax.parse('20 mtime=1491436800\n').mtime, new Date('2017-04-06'))
  t.end()
})
