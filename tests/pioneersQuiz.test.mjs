import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const DATASET_PATH = path.resolve('src/data/pioneersQuiz.js')
const DATASET_SOURCE = readFileSync(DATASET_PATH, 'utf8')

function loadDatasetWithoutVite(source) {
  const transformed = source
    .replace(
      /^import\s+(\w+)\s+from\s+'@\/([^']+)'$/gm,
      (_, varName, relPath) => `const ${varName} = 'src/${relPath}'`
    )
    .replace(/export\s+const\s+PIONEERS_QUIZ\s*=/, 'const PIONEERS_QUIZ =')

  return new Function(`${transformed}\nreturn PIONEERS_QUIZ;`)()
}

const PIONEERS_QUIZ = loadDatasetWithoutVite(DATASET_SOURCE)

const APPROVED_LICENSE_PATTERN =
  /^(Public Domain|CC0|CC BY( [0-9.]+)?|CC BY-SA( [0-9.]+)?)$/

const GENDER_LEAK_PATTERN =
  /\b(female|woman|women|male|man|men|she|her|hers|herself|he|him|his|himself)\b/i

describe('pioneersQuiz dataset integrity', () => {
  it('contains 30 pioneers with unique ids and names', () => {
    assert.equal(PIONEERS_QUIZ.length, 30)
    assert.equal(new Set(PIONEERS_QUIZ.map((p) => p.id)).size, 30)
    assert.equal(new Set(PIONEERS_QUIZ.map((p) => p.name)).size, 30)
  })

  it('every entry has required non-empty fields and an approved free license', () => {
    const requiredFields = [
      'id',
      'name',
      'era',
      'technology',
      'question',
      'hint',
      'reinforcement',
      'image',
      'imageAlt',
      'credit',
      'license',
    ]

    for (const pioneer of PIONEERS_QUIZ) {
      for (const field of requiredFields) {
        assert.equal(
          typeof pioneer[field],
          'string',
          `${pioneer.id}.${field} must be a string`
        )
        assert.ok(
          pioneer[field].trim().length > 0,
          `${pioneer.id}.${field} must be non-empty`
        )
      }
      assert.match(
        pioneer.license,
        APPROVED_LICENSE_PATTERN,
        `${pioneer.id} license "${pioneer.license}" is not in approved free-license allowlist`
      )
    }
  })

  it('every imported pioneer portrait exists as a valid WebP under 100 KB', () => {
    for (const pioneer of PIONEERS_QUIZ) {
      const filePath = path.resolve(pioneer.image)
      assert.ok(existsSync(filePath), `Missing portrait file: ${pioneer.image}`)

      const size = statSync(filePath).size
      assert.ok(
        size <= 102400,
        `${pioneer.image} is ${size} bytes (expected <= 102400)`
      )

      const header = readFileSync(filePath).subarray(0, 12)
      assert.equal(
        header.subarray(0, 4).toString('ascii'),
        'RIFF',
        `${pioneer.image} missing RIFF header`
      )
      assert.equal(
        header.subarray(8, 12).toString('ascii'),
        'WEBP',
        `${pioneer.image} missing WEBP signature`
      )
    }
  })

  it('every question parses cleanly via e2e loadAnswerKey regex', () => {
    const blockRegex =
      /name:\s*'([^']+)'[\s\S]*?question:\s*(?:'([^']+)'|"([^"]+)")/g
    const parsed = new Map()
    for (const match of DATASET_SOURCE.matchAll(blockRegex)) {
      const name = match[1]
      const question = (match[2] || match[3]).replace(/\s+/g, ' ').trim()
      parsed.set(question, name)
    }

    assert.equal(parsed.size, PIONEERS_QUIZ.length)
    for (const pioneer of PIONEERS_QUIZ) {
      const normalized = pioneer.question.replace(/\s+/g, ' ').trim()
      assert.equal(
        parsed.get(normalized),
        pioneer.name,
        `E2E answer key failed to parse question for ${pioneer.name}`
      )
    }
  })

  it('no attempt-1 question prompt leaks gender', () => {
    const leaks = []
    for (const pioneer of PIONEERS_QUIZ) {
      const match = pioneer.question.match(GENDER_LEAK_PATTERN)
      if (match) {
        leaks.push(`${pioneer.id}: matched "${match[0]}"`)
      }
    }
    assert.deepEqual(leaks, [])
  })

  it('has no orphaned portrait assets on disk and uses verified portraits only', () => {
    const importedFiles = new Set(
      PIONEERS_QUIZ.map((p) => path.basename(p.image))
    )
    const diskFiles = readdirSync(
      path.resolve('src/assets/images/pioneers')
    ).filter((f) => f.endsWith('.webp'))

    assert.deepEqual([...diskFiles].sort(), [...importedFiles].sort())
    assert.ok(
      !PIONEERS_QUIZ.some((p) => p.id === 'jerry-lawson'),
      'jerry-lawson lacked a verified PD/CC portrait of the engineer and must not be shipped'
    )
    assert.ok(
      PIONEERS_QUIZ.some((p) => p.id === 'elijah-mccoy'),
      'elijah-mccoy verified PD backup must be present'
    )
  })

  it('reflects verified biographical accuracy for Mensah, Gilbert, and Chappelle', () => {
    const byId = new Map(PIONEERS_QUIZ.map((p) => [p.id, p]))

    const mensah = byId.get('thomas-mensah')
    assert.ok(mensah, 'thomas-mensah entry missing')
    assert.equal(mensah.era, '1980s–2020s')
    assert.ok(
      !mensah.question.includes('at Corning and Bell Labs'),
      'Mensah fiber-drawing speed breakthroughs were at Corning before Bell Labs'
    )

    const gilbert = byId.get('juan-gilbert')
    assert.ok(gilbert, 'juan-gilbert entry missing')
    assert.ok(
      !gilbert.hint.includes('He chairs '),
      'Juan Gilbert stepped down as CISE chair in 2025'
    )

    const chappelle = byId.get('emmett-chappelle')
    assert.ok(chappelle, 'emmett-chappelle entry missing')
    assert.ok(
      !chappelle.imageAlt.includes('Dr.'),
      'Emmett Chappelle did not hold a Ph.D.'
    )
  })
})
