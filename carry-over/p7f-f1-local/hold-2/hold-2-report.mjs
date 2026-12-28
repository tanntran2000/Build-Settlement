import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const folder=path.dirname(fileURLToPath(import.meta.url));
function git(args){const result=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});if(result.status!==0)throw Error(result.stderr);return result.stdout.trim();}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
const nums=git(['diff','--numstat',base]).split('\n').map(line=>line.split('\t'));
const untracked=git(['ls-files','--others','--exclude-standard']).split('\n').filter(Boolean);
let added=0,removed=0;
for(const [a,d,file] of nums)if(!file.includes('/fixtures/')){added+=Number(a);removed+=Number(d);}
for(const file of untracked)if(!file.includes('/fixtures/')){const text=fs.readFileSync(file,'utf8');added+=text.split('\n').length-Number(text.endsWith('\n'));}
fs.writeFileSync(path.join(folder,'changed-files.txt'),[...nums.map(row=>row[2]),...untracked].sort().join('\n')+'\n');
const output=fs.readFileSync(path.join(folder,'release-units-1.txt'),'utf8');
const failures=output.split('\n').filter(line=>/^ FAIL /.test(line));
fs.writeFileSync(path.join(folder,'unit-failures.txt'),failures.join('\n')+'\n');
const lawStart=output.indexOf(' FAIL  packages/simulation/src/__tests__/law-week.test.ts');
const lawEnd=output.indexOf(' FAIL ',lawStart+7);
const law=output.slice(lawStart,lawEnd<0?undefined:lawEnd).replace(/\n[^\n]*\[5\/22\][^\n]*\n/g,'\n');
fs.writeFileSync(path.join(folder,'hold-output.txt'),law);
fs.writeFileSync(path.join(folder,'report.md'),`# F1 HOLD 2 — bước 3/7

Chưa push. Unit suite có một file ngoài danh sách Step 0 §2: \`packages/simulation/src/__tests__/law-week.test.ts:104\`. Brief yêu cầu HOLD ngay khi gặp lỗi loại này. Không sửa product/test sau khi nhận diện HOLD.

1. Base \`${base}\`; HEAD RED \`${head}\`; tree HEAD \`${tree}\`; branch \`feat/work-slots-rules\`. Chỉ có RED commit \`test: work slots and leads (F1)\`; chưa GREEN commit. Product WIP được giữ nguyên, chưa commit; tree trên là RED, không phải tree WIP.
2. Release sau HOLD 1: \`3f964021\`, plan “Type errors in F1”, Tân: “Cho sửa tiếp F1”. Đã dùng 1/5 lượt typecheck mới. Cả core/simulation/persistence/content/UI đều exit 0; UI 0 errors/0 warnings. Log \`release-type-round-1.txt\`. Helper \`withoutV23<T extends object>\` dùng shape \`V23Projection\` được đặt tên một lần, giữ kết quả generic T và hỗ trợ cả \`{city,npcs}\` lẫn city trực tiếp (caller \`upgrade-v21.test.ts:19\` có union city/session). Không đổi compiler hay thêm any/ignore.
3. RED đã ghi trước product: 646 fail/5913 pass và một suite parse error, exit 1; sau sửa script RED: 62 fail/130 pass trên 8 file. Toàn unit suite sau product tại lượt mới: **22 fail/6578 pass, 12 file fail/255 file pass, 6600 tests, 136.94 s, exit 1**. Danh sách chính xác trong \`unit-failures.txt\`; output đầy đủ lỗi trong \`release-units-1.txt\`. 63 test F1 mới không xuất hiện trong danh sách fail. Suite chạy trước/trong lượt định dạng thuần whitespace; chưa chạy lại sau khi định dạng và không tuyên bố final head đạt.
4. HOLD cụ thể: \`law-week.test.ts\` so society cũ với society mới có thêm \`garrison:{}\`; diff chỉ hiện trường này. File không có trong Step 0 §2; chưa chạm vào nó. Đề nghị chủ phạm vi duyệt projection chỉ bỏ đúng trường v23 khi so baseline, giữ nguyên mọi giá trị gameplay/assertion cũ. Hai khoảng trống đã thấy nhưng chưa xử lý: fixture \`simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts\` được stack lỗi NTR gọi tới và chưa có trong §2; \`guard-bot.test.ts\` vẫn pin 67 command trong khi F1 cần registry 68 (chưa sửa registry nên đây là gap tĩnh, chưa phải test fail). Không đổi hash baseline craft/NTR hay expectation nào để làm suite xanh.
5. Hiện ${nums.length+untracked.length} file khác base, ${added} thêm/${removed} xóa = ${added+removed} changed lines không tính fixtures; danh sách \`changed-files.txt\`. Các file mới đã tách statement ra từng dòng, chỉnh spacing bằng TypeScript printer và token-boundary whitespace, không đổi assertion/expected. Chưa hoàn tất các slice GREEN hay guard bot. Gates 1–7 tại final head, browser specs, bot 500×2×104, sameness, timing median/p95, balance, save-size và first download: **chưa chạy/đo**. Không push/PR/review/install/full smoke hay tạo worktree. Giữ môi trường được giao để bảo toàn WIP; thu hồi 0 B.

Log HOLD ngắn: \`hold-output.txt\`. Bước tiếp theo (1 phút): Orchestrator đọc diff garrison và quyết định phạm vi xử lý HOLD 2; các lỗi còn lại chỉ được sửa sau release phù hợp. Step 0 và RED commit giữ nguyên.

Ghi chú tooling: hai lượt đọc đầu tiên đoán tên runner.ts/eslint.config.js và một glob kiểu Unix trên PowerShell thất bại; đã dùng inventory để đọc đúng run.ts/eslint.config.mjs và scope glob. Chỉ lỗi đọc, không product mutation. Log console guard summary JSON được rút về số liệu tổng để delivery không chứa full JSON test report; output assertion thất bại vẫn giữ.
`);
fs.appendFileSync(path.join(folder,'progress.md'),'\nHOLD 2: typecheck release round 1 passed all five parts. Workspace unit run failed 22/6600; law-week.test.ts:104 is outside approved Step 0 list. Product edits stopped immediately on identification. No GREEN commit or push.\n');
for(const entry of fs.readdirSync(folder,{withFileTypes:true}))if(entry.isFile()&&entry.name!=='SHA256SUMS.txt'){
 const file=path.join(folder,entry.name);
 let text=fs.readFileSync(file,'utf8');
 text=text.replace(/^(GUARD_(?:FIXED|DEEP)_SUMMARY) (\{[^\n]*\})$/gm,(_all,label,json)=>{
   try{const value=JSON.parse(json);return label+' '+JSON.stringify({mode:value.mode,baselineRuns:value.baselineRuns,seedCount:value.seedCount,weeks:value.weeks,runs:value.runs,milliseconds:value.milliseconds,failures:(value.records??[]).filter(row=>row.failure).length,detail:'Full JSON report omitted from delivery.'});}
   catch{return label+' Full JSON report omitted from delivery.';}
 });
 text=text.replace(/[A-Z]:[\\/][^\s"'<>]+/gi,'<local-path>').replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<email>');
 fs.writeFileSync(file,text);
}
const names=fs.readdirSync(folder).filter(name=>name!=='SHA256SUMS.txt'&&fs.statSync(path.join(folder,name)).isFile()).sort();
const sums=names.map(name=>{const data=fs.readFileSync(path.join(folder,name));if(data.length>5_000_000)throw Error('Oversize packet file');return createHash('sha256').update(data).digest('hex')+'  '+name;}).join('\n')+'\n';
fs.writeFileSync(path.join(folder,'SHA256SUMS.txt'),sums);
console.log(JSON.stringify({head,tree,added,removed,files:nums.length+untracked.length,packetFiles:names.length,report:'report.md'}));
