import 'dotenv/config'
import { prisma } from '../src/lib/prisma.js'
const c = await prisma.course.findUnique({ where: { slug: 'a-escola-chamou-e-agora' }, select: { coverImage: true, updatedAt: true, modules: { select: { lessons: { select: { id: true, title: true, order: true, thumbnail: true, videoSource: true, videoRef: true, updatedAt: true } } } } } })
console.log(JSON.stringify(c, null, 1))
await prisma.$disconnect()
