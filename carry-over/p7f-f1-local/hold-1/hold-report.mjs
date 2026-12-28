import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const folder=path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1'));
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
function git(args){const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});if(r.status!==0)throw Error(r.stderr);return r.stdout.trim();}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
const nums=git(['diff','--numstat',base]).split('\n').map(s=>s.split('\t'));
let added=0,removed=0;
for(const [a,d,p] of nums)if(!p.includes('/fixtures/')){added+=Number(a);removed+=Number(d);}
const untracked=git(['ls-files','--others','--exclude-standard']).split('\n').filter(Boolean);
for(const p of untracked)if(!p.includes('/fixtures/')){const s=fs.readFileSync(p,'utf8');added+=s.split('\n').length-Number(s.endsWith('\n'));}
const changed=[...nums.map(r=>r[2]),...untracked].sort();
fs.writeFileSync(path.join(folder,'changed-files.txt'),changed.join('\n')+'\n');
const report=`# F1 HOLD — bước 3/7

Chưa push. Dừng theo AGENTS §4 sau hai lượt sửa typecheck vẫn chưa đạt. Không có GREEN commit, gate cuối hay phép đo hiệu năng cuối.

1. Base \`${base}\`; HEAD RED \`${head}\`; tree HEAD \`${tree}\`. Nhánh \`feat/work-slots-rules\`. Commit duy nhất: \`test: work slots and leads (F1)\`. Product đang ở working tree, chưa commit; tree trên không đại diện cho product WIP.
2. RED: suite mới ban đầu 59 fail/4 pass (exit 1); workspace 646 fail/5913 pass và một suite lỗi parse (exit 1). Sau sửa script chuẩn bị: 62 fail/130 pass trong 8 file (exit 1). GREEN cục bộ mới nhất: 63/63 test F1 mới, 5 file, exit 0 (\`green-new-2.txt\`). Chưa chạy toàn workspace sau product edits.
3. HOLD: \`npm run typecheck\`, exit 2. Lượt đầu lỗi kiểu catalog và row validation; lượt sửa 1 đi tới lỗi kiểu các test persistence; lượt sửa 2 phát sinh lỗi generic helper ở \`packages/core/src/__tests__/helpers/npcs.ts:159\`: \`TS2488: Type ... must have a '[Symbol.iterator]()' method\`. Log đầy đủ: \`green-typecheck-3.txt\`. Giả định cần xem lại: helper generic \`withoutV23<T>\` có thể lặp trực tiếp giá trị trả về từ \`Reflect.get\` với T chưa ràng buộc. Không sửa tiếp sau HOLD.
4. Phạm vi hiện tại: ${changed.length} file, ${added} thêm/${removed} xóa = ${added+removed} changed lines không tính fixtures (gồm file mới chưa track). Danh sách: \`changed-files.txt\`. Product edits nằm trong allowlist F1. Guard-bot chưa triển khai; các browser specs có thay đổi RED nhưng chưa chạy. State/save, leads, team context, công thức, trim hooks và UI tối thiểu đã viết; chưa được chứng minh toàn bộ. Không tăng scope sang hiệu ứng garrison/F2.
5. Gates 1–7 tại final head: chưa chạy; bot 500×2×104, sameness, timing median/p95, balance, first download và save-size: chưa đo. Không push vì chưa đạt typecheck; không PR/review/install/worktree mới/full smoke. Giữ nguyên worktree được chỉ định để bảo toàn WIP; không thu hồi dung lượng. Bước kế tiếp: Orchestrator đọc HOLD và quyết định mở lượt xử lý lỗi kiểu này.

Các sửa chuẩn bị đã ghi nhận: regex RED gây parse error được sửa một lượt, giữ nguyên ngữ nghĩa assignment; test MOVE_TO_ROOM được bắt đầu bằng một MOVE_NPC_HOME hợp lệ; fixture upgrade được cấp đủ Wood/Iron. Giữ nguyên kỳ vọng/assertion. Một lệnh đọc rg dùng brace expansion kiểu shell Unix trên PowerShell lỗi parse; đã đọc lại bằng danh sách path tường minh, không chạm product.

Binding: plan/spec \`13e70ec5b02126621b3f2716df0a02f7eb4601f9\`, Clarifications 1–12. Không thay đổi \`step-0/\`.
`;
fs.writeFileSync(path.join(folder,'report.md'),report);
fs.appendFileSync(path.join(folder,'progress.md'),'\nHOLD: two corrective typecheck rounds still fail. Latest: TS2488 at helpers/npcs.ts:159, exit 2. New F1 tests 63/63 pass, exit 0. No GREEN commit, final gates, push or measurements. Product editing stopped.\n');
// Packet files are local evidence; remove any host path accidentally emitted by a tool.
for(const entry of fs.readdirSync(folder,{withFileTypes:true}))if(entry.isFile()&&entry.name!=='SHA256SUMS.txt'){
 const p=path.join(folder,entry.name),s=fs.readFileSync(p,'utf8');
 const safe=s.replace(/[A-Z]:[\\/][^\s"'<>]+/gi,'<local-path>').replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<email>');
 if(s!==safe)fs.writeFileSync(p,safe);
}
const names=fs.readdirSync(folder).filter(n=>n!=='SHA256SUMS.txt'&&fs.statSync(path.join(folder,n)).isFile()).sort();
const sums=names.map(name=>{const data=fs.readFileSync(path.join(folder,name));if(data.length>5_000_000)throw Error('Packet exceeds per-file limit');return createHash('sha256').update(data).digest('hex')+'  '+name;}).join('\n')+'\n';
fs.writeFileSync(path.join(folder,'SHA256SUMS.txt'),sums);
console.log(JSON.stringify({head,tree,files:changed.length,added,removed,packetFiles:names.length,report:'report.md',manifest:'SHA256SUMS.txt'}));
