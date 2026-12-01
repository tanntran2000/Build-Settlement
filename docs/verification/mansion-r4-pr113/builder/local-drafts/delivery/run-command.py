from pathlib import Path
import subprocess, sys, datetime, os
sys.stdout.reconfigure(encoding='utf-8')
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
out=Path(__file__).resolve().parent
name,command=sys.argv[1:3]
def git(arg): return subprocess.check_output(['git',*arg],cwd=root).decode().strip()
header=f'UTC {datetime.datetime.now(datetime.timezone.utc).isoformat()}\nHEAD {git(["rev-parse","HEAD"])}\nTREE {git(["rev-parse","HEAD^{tree}"])}\nCOMMAND {command}\n'
env=os.environ.copy();env['NO_COLOR']='1';env['FORCE_COLOR']='0'
r=subprocess.run(['cmd.exe','/d','/s','/c',command],cwd=root,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,env=env)
output=r.stdout.decode('utf-8',errors='replace')
text=header+output+f'\nEXIT_CODE {r.returncode}\nUTC_END {datetime.datetime.now(datetime.timezone.utc).isoformat()}\n'
(out/(name+'.txt')).write_text(text,encoding='utf-8',newline='\n')
print(header+ '\n'.join(output.splitlines()[-55:])+f'\nEXIT_CODE {r.returncode}')
sys.exit(r.returncode)
