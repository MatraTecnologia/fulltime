import 'dotenv/config'
import { mux } from '../src/lib/mux.js'
const u = await mux.video.uploads.retrieve('IBZPb9InJ01VTYxT95Ze00Na2IaKpEX02jsE00YKvCYEFf4')
console.log(JSON.stringify({ status: u.status, asset_id: u.asset_id, error: u.error, timeout: u.timeout }))
if (u.asset_id) { const a = await mux.video.assets.retrieve(u.asset_id); console.log(JSON.stringify({ status: a.status, duration: a.duration, playback_ids: a.playback_ids, errors: a.errors })) }
