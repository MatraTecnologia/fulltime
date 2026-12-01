import 'dotenv/config'
import { prisma } from '../src/lib/prisma.js'
import { mux } from '../src/lib/mux.js'
const vaId = 'cmx54wuxr000301pqd7fjvmvo', lessonId = 'cmx552ji10000w46vly9kotdy'
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
const deadline = Date.now() + 58 * 60_000
while (Date.now() < deadline) {
  const va = await prisma.videoAsset.findUniqueOrThrow({ where: { id: vaId } })
  if (va.status === 'READY' && va.playbackId) {
    const l = await prisma.lesson.findUniqueOrThrow({ where: { id: lessonId } })
    if (l.videoRef !== va.playbackId) await prisma.lesson.update({ where: { id: lessonId }, data: { videoSource: 'MUX', videoRef: va.playbackId, durationSec: va.durationSec ?? undefined } })
    console.log('READY via db', va.playbackId, va.durationSec); break
  }
  const u = await mux.video.uploads.retrieve(va.uploadId!)
  if (u.status === 'errored' || u.status === 'timed_out' || u.status === 'cancelled') { console.log('UPLOAD', u.status, JSON.stringify(u.error)); break }
  if (u.asset_id) {
    const a = await mux.video.assets.retrieve(u.asset_id)
    if (a.status === 'errored') { await prisma.videoAsset.update({ where: { id: vaId }, data: { assetId: a.id, status: 'ERRORED', error: JSON.stringify(a.errors) } }); console.log('ASSET errored'); break }
    if (a.status === 'ready') {
      const playbackId = a.playback_ids?.[0]?.id ?? null
      const durationSec = typeof a.duration === 'number' ? Math.round(a.duration) : null
      await prisma.videoAsset.update({ where: { id: vaId }, data: { assetId: a.id, status: 'READY', playbackId, durationSec } })
      await prisma.lesson.update({ where: { id: lessonId }, data: { videoSource: 'MUX', videoRef: playbackId, durationSec: durationSec ?? undefined } })
      console.log('READY', playbackId, durationSec); break
    }
    await prisma.videoAsset.update({ where: { id: vaId }, data: { assetId: a.id, status: 'PROCESSING' } })
  }
  await sleep(20_000)
}
await prisma.$disconnect()
