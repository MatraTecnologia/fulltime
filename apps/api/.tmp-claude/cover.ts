import 'dotenv/config'
import { prisma } from '../src/lib/prisma.js'
const c = await prisma.course.update({ where: { slug: 'a-escola-chamou-e-agora' }, data: { coverImage: 'https://fulltime-api.zyazgb.easypanel.host/static/uploads/50bebd0a-b65a-4161-bc1f-363382d4d53b.jpg' }, select: { slug: true, coverImage: true } })
console.log(JSON.stringify(c))
await prisma.$disconnect()
