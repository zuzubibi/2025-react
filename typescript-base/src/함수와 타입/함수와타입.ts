/**
 * 함수 타입 정의
 */

function func(a: number, b: number): number {
    return a + b;
}


/**
 * 화살표 함수의 타입을 정의하는 방법
 */

const add = (a: number, b: number)=> a + b;

/**
 * 함수의 매개변수
 */

function introduce(name = '이정환', tall?: number) {
    console.log(`name : ${name}`);
}

introduce('이정환', 124);

introduce('이수빈');

function getSum(...rest: number[]) {
    let sum = 0;
    rest.forEach((it) => sum += it);
    return sum;
}

getSum(1, 2, 3)
getSum(1,2,3,4,5)