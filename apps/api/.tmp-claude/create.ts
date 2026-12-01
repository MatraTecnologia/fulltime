import 'dotenv/config'
import { prisma } from '../src/lib/prisma.js'
const moduleId = 'cmx54itl9000201pqa8n1i3fl'
const lesson = await prisma.lesson.create({ data: { moduleId, title: 'A escola chamou e agora? — Aula 1', order: 1, videoSource: 'NONE' } })
await prisma.videoAsset.update({ where: { id: 'cmx54wuxr000301pqd7fjvmvo' }, data: { lessonId: lesson.id } })
console.log('lesson', lesson.id)
await prisma.$disconnect()
