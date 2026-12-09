const {add,sub,mul,div} = require('./calculator');

describe("Calculator Test",()=>{
    test("Add 2 Numbers",()=>{
  expect(add(10,20)).toBe(30);

})
test("Subtract 2 Numbers",()=>{
  expect(sub(10,20)).toBe(-10);

})
test("Multiple of 2 Numbers",()=>{
  expect(mul(10,20)).toBe(200);

})
test("Division 2 Numbers",()=>{
  expect(div(100,20)).toBe(5);

})
})

test('Check String',()=>{
    const course = ['React','Express','MongoDB'];
    expect('React Library').toContain('React');
})

test('Check Values',()=>{
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(10).toEqual(10);
    expext(0.3).toBe(0.3);
})