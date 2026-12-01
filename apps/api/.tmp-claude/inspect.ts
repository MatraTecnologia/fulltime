import 'dotenv/config'
import { prisma } from '../src/lib/prisma.js'
import { mux } from '../src/lib/mux.js'
const courses = await prisma.course.findMany({ select: { id: true, slug: true, title: true, status: true, modules: { select: { id: true, title: true, order: true, lessons: { select: { id: true, title: true, order: true, videoSource: true, videoRef: true } } }, orderBy: { order: 'asc' } } } })
console.log(JSON.stringify(courses.filter(c => /escola/i.test(c.slug + c.title)), null, 1))
console.log('all slugs:', courses.map(c => c.slug).join(', '))
const assets = await mux.video.assets.list({ limit: 10 })
for (const a of assets.data) console.log(a.id, a.status, a.duration, JSON.stringify(a.playback_ids), a.passthrough, (a as any).meta?.title, a.created_at)
const va = await prisma.videoAsset.findMany({ orderBy: { createdAt: 'desc' }, take: 5 })
console.log('videoAssets:', JSON.stringify(va))
await prisma.$disconnect()
