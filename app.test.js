
const {test}=require('node:test');
const assert=require('node:assert');
const server=require('./app');

test('Application should return welcome message',async()=>{
    await new Promise(resolve=>server.listen(0,resolve));
    const port=server.address().port;
    const response=await fetch(`http://localhost:${port}`);
    const data=await response.text();
    assert.strictEqual(response.status,200);
    assert.match(data,/Welcome to my Node.js DevOps Application/);
    server.close();
});
