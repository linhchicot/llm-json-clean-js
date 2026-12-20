const {test}=require("node:test");const assert=require("node:assert");const {clean,extract}=require("..");
test("think",()=>assert.deepStrictEqual(extract("<think>reason</think>{\"a\":1}"),{a:1}));
test("array",()=>assert.deepStrictEqual(extract("noise [1,2] tail"),[1,2]));
