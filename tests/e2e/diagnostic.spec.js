import {test,expect} from '@playwright/test';
test('mobile diagnostic, export and clear without external traffic',async({page})=>{
 const external=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8080'))external.push(r.url());});
 await page.goto('/');await expect(page.getByRole('button',{name:'Exportar sessão JSON'})).toBeDisabled();
 await page.getByRole('button',{name:'Executar diagnóstico'}).click();
 await expect(page.locator('#status')).toContainText('Diagnóstico concluído');
 await page.getByLabel('Condição observada').selectOption('moving');
 const promise=page.waitForEvent('download');await page.getByRole('button',{name:'Exportar sessão JSON'}).click();
 const download=await promise;expect(download.suggestedFilename()).toBe('wifi-pose-session.json');
 const stream=await download.createReadStream();let text='';for await(const c of stream)text+=c;
 const report=JSON.parse(text);expect(report.condition).toBe('moving');expect(report.csiCollected).toBe(false);expect(report.poseEstimated).toBe(false);
 await page.getByRole('button',{name:'Limpar sessão'}).click();await expect(page.getByRole('button',{name:'Exportar sessão JSON'})).toBeDisabled();
 expect(external).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
