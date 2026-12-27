// Prints everything the bundled voice should say, as JSON.   node scripts/voice/list.mjs > /tmp/voice.json
import { loadCourse } from '../load-course.mjs'

const C = await loadCourse()
console.log(JSON.stringify(C.recordItems.map((r) => ({ key: r.key, group: r.group, text: r.group === 'rimes' ? r.key.split('/')[1] : r.name }))))
