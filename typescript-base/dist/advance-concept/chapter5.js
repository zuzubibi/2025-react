"use strict";
/**
 * 타입 단언 (type Assertion)
 */
let person = {};
person.name = '이수빈';
person.age = 27;
let dog = {
    name: '돌돌이',
    color: 'brown',
    breed: '진도',
};
/**
 * 타입 단언의 규칙
 * 단언식 = 값 as 단언
 * A as B
 * A가 B의 Super type이거나
 * A가 B의 Sub type이어야 함
 */
let num1 = 10;
let num2 = 10;
let num3 = 10; // 다중 단언 (안좋은 방법임..)
/**
 * const 단언
 */
let num4 = 10;
const cat = {
    name: '야옹이',
    color: 'yellow'
};
let post = {
    title: '게시글1',
    author: '이수빈'
};
const len = post.author.length;
