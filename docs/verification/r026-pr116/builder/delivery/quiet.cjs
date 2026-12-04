module.exports=c=>{
 const script=`$samples = @()
for ($i = 0; $i -lt 5; $i++) {
 Start-Sleep -Seconds 1
 $cpu = Get-CimInstance -ClassName Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'" -ErrorAction Stop
 if ($null -eq $cpu) { throw 'CPU counter unavailable' }
 $samples += [pscustomobject]@{ utc = [DateTime]::UtcNow.ToString('o'); percent = [double]$cpu.PercentProcessorTime }
}
$listeners = @([System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners() | Where-Object { $_.Port -eq 4173 -or $_.Port -eq 4174 } | ForEach-Object { $_.ToString() })
[pscustomobject]@{ method = 'Win32_PerfFormattedData_PerfOS_Processor _Total PercentProcessorTime, five samples at one-second intervals'; samples = $samples; listeners = $listeners } | ConvertTo-Json -Depth 5
`;
 c.write('quiet-machine.ps1',script);
 const r=c.run('powershell.exe',['-NoProfile','-File',c.path.join(c.delivery,'quiet-machine.ps1')]);
 const data=JSON.parse(r.stdout);
 c.check(data.samples.length===5,'Five CPU samples');
 const values=data.samples.map(x=>x.percent);
 c.check(values.every(x=>Number.isFinite(x)&&x>=0&&x<=100),'Valid CPU samples');
 data.mean=values.reduce((a,b)=>a+b,0)/5;data.max=Math.max(...values);
 data.quiet=data.mean<=10&&data.max<=15&&data.listeners.length===0;
 data.head=c.head;data.tree=c.tree;
 c.write(c.phase+'.json',JSON.stringify(data,null,2)+'\n');
 c.append(`Quiet=${data.quiet}; mean=${data.mean}%; max=${data.max}%; ports 4173/4174 free=${data.listeners.length===0}\n`);
};
