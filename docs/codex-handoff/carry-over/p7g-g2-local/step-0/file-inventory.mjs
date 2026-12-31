import {spawnSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const d=dirname(fileURLToPath(import.meta.url));
const r=spawnSync('git',['diff','e7391919c1433bbe0f2f6e55b4f3d56c31b1d022','HEAD','--numstat'],{shell:false,encoding:'utf8'});if(r.status)throw Error(r.stderr);
const specific={
 'packages/core/src/character/validate.ts':['G2.1','Nối proof patient/healed/inside vào cả load và live guard','Không có thì field đúng riêng lẻ vẫn sai khi ghép'],
 'packages/core/src/index.ts':['G2.1','Export helper core qua ranh giới package hiện tại','Import xuyên nội bộ sẽ tạo lệ thuộc không cần thiết'],
 'packages/core/src/data/npc-camp-text.json':['G2.2','Letters/refusals là data, nhãn action dùng lại cùng nguồn','Không sửa thì phải hard-code text trong logic'],
 'packages/core/src/mansion/effects.ts':['G2.1','Patient không tạo Mansion bonus','Chỉ chặn UI vẫn để bonus chạy'],
 'packages/core/src/mansion/rules.ts':['G2.1','Một điều kiện patient cho City/Mansion post activity','Lặp kiểm tra ở từng nơi dễ lệch'],
 'packages/core/src/ntr/invariants.ts':['G2.2','Chỉ card leader được tồn tại sau Let her go để Follow/Plead dùng được','Chặn Follow ở Let her go; cần chốt nghĩa khác'],
 'packages/core/src/ntr/rules.ts':['G2.2','Patient và người có call không có encounter route cạnh tranh','Dọn sau khi đã tiêu draw sẽ vi phạm stream'],
 'packages/core/src/trial/items.ts':['G2.2','Context transient đưa nguy hiểm, quiet Security và Hospital hoạt động vào tick','Quét lại hoặc thêm state lưu đều lớn hơn'],
 'packages/core/src/trial/types.ts':['G2.2','Optional betrayer trong crime report để gọi đúng tên và cộng hold','Suy đoán từ text không đáng tin'],
 'packages/simulation/src/camp-call.ts':['G2.2','Tách xử lý Stop/Follow/Inside và meeting không tình dục','Gộp vào camp-command sẽ trộn nhiều trách nhiệm'],
 'packages/simulation/src/camp-leader.ts':['G2.3','Tách lifecycle leader/quiet/cleanup','Gộp vào camp-week khó rà soát thứ tự'],
 'packages/simulation/src/camp-move.ts':['G2.2','Clear Haunted dưới20 và gia nhập khi bắt lại hold100','Không sửa thì load hoặc End Week bị EXECUTION_ERROR'],
 'packages/simulation/src/camp-rescue.ts':['G2.3','Capture đóng plan/call trước meeting; thư joined khi bắt lại100','Dọn muộn sẽ có cuộc gặp với leader trong tù'],
 'packages/simulation/src/character-life-command.ts':['G2.1','Nối commands, thứ tự tick, reconcile và report tiền sau điều trị','Một dispatcher khác làm lệch transaction hiện tại'],
 'packages/simulation/src/household-week.ts':['G2.1','Agreed request chữa hold, patient không Intimacy và call được dọn','Bỏ qua request tạo lỗ trong cap5/proof'],
 'packages/simulation/src/mansion-command.ts':['G2.1','Chặn training của patient ở dispatcher hiện tại','Chỉ chặn đường City vẫn còn đường Mansion'],
 'packages/simulation/src/npc-care-command.ts':['G2.1','Surgery scar dùng giá/cap/Herbs hiện tại','Tạo command Surgery riêng là subsystem thừa'],
 'packages/simulation/src/npc-ntr-command.ts':['G2.2','allow leader UNKNOWN_LANE trước các guard khác; Plead card leader','Không sửa thì Follow tạo card không giải được'],
 'packages/simulation/src/tile-trial-week.ts':['G2.1','Ghi Hospital thực sự được vận hành vào context transient','Kiểm tra đủ staff nhưng thiếu funding có thể vẫn chữa'],
 'packages/ui/src/report-labels.ts':['G2.2','Ba LogAction mới bắt buộc có label để typecheck; đọc từ data','Bỏ label hoặc cast sẽ nới kiểu'],
};
function task(f){if(f.endsWith('camp-v03.test.ts')||f.endsWith('camp-work.test.ts')||f.includes('camp-calls.')||f.includes('camp-recapture.'))return 'G2.2';if(f.includes('camp-leader.'))return 'G2.3';if(f.includes('guard-bot/')||f.includes('camp-bot-home.'))return 'G2.4';if(f.startsWith('packages/ui/')&& !f.endsWith('report-labels.ts')||f==='tests/e2e/camp-room.spec.ts')return 'Room';if(specific[f])return specific[f][0];if(/camp\/(calls|rules)\.ts|camp-week\.ts|camp-command\.ts|crime-week\.ts|npc-ntr-week\.ts/.test(f))return 'G2.2';if(f.endsWith('order-week.ts'))return 'G2.3';return 'G2.1';}
function listed(f){return f.startsWith('packages/core/src/camp/')||f.startsWith('packages/core/src/interaction/')||['camp-home.ts','camp-week.ts','camp-command.ts','crime-week.ts','npc-interaction-command.ts','npc-ntr-week.ts','npc-life-week.ts','order-week.ts'].some(n=>f==='packages/simulation/src/'+n);}
const lines=['file\ttask\tkind\tadded\tdeleted\tinG2FileList\treason\talternative'],sizes=new Map();
for(const l of r.stdout.trim().split(/\r?\n/)){
 const [a,b,f]=l.split('\t'),test=f.includes('__tests__')||f.startsWith('tests/'),json=f.endsWith('.json'),t=task(f),kind=json?'JSON':test?'test':'product';
 const why=specific[f]?.[1]??(t==='Room'?'Room đã được giao riêng: lazy load, visible, retry, focus/tab':test?'Test/fixture nghiệm thu và hồi quy; tên test ở packet':'Thuộc gói G2 trong bảng Files của plan');
 const alt=specific[f]?.[2]??(t==='Room'?'Không sửa thì không có chỗ dưới trần first download':test?'Không thêm thì thiếu bằng chứng regression':'Giữ cách nối hiện tại nhỏ nhất');
 lines.push([f,t,kind,a,b,listed(f),why,alt].join('\t'));
 const k=t+'\t'+kind;sizes.set(k,(sizes.get(k)??0)+Number(a)+Number(b));
}
writeFileSync(join(d,'measurements/files.tsv'),lines.join('\n')+'\n');
writeFileSync(join(d,'measurements/size.tsv'),'task\tkind\tchangedLines\n'+[...sizes].sort().map(([k,v])=>k+'\t'+v).join('\n')+'\n');
console.log('files',lines.length-1,'changed lines without JSON',[...sizes].filter(([k])=>!k.endsWith('JSON')).reduce((n,[,v])=>n+v,0));
