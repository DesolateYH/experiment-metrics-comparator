import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('pairs on IDs rather than row positions',()=>assert.match(analyze(['a|1\nb|5','b|4\na|3']),/`a`: \+2.0000[\s\S]*`b`: -1.0000/));
test('rejects duplicates and incomplete pairing',()=>{
 assert.throws(()=>analyze(['a|1\na|2','a|2']),/unique/);
 assert.throws(()=>analyze(['a|1','b|2']),/same non-empty set/);
});
