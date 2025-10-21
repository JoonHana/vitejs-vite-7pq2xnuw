/**
 * JavaScript 8일차 과제
 * 오류 해결하기 2
 *
 * 출력 확인법
 * Terminal 창에 다음 코드를 작성해주세요.
 * node main
 *
 * 요구사항
 * 아래 코드를 수정하여 출력값과 기대값을 같게 만들어주세요.
 * 기대값
    학생 번호: 1001
    학생 번호: 1002
    학생 번호: 1003
    학생 번호: 1004
    학생 번호: 1005
  * 출력값
    학생 번호: 1006
    학생 번호: 1006
    학생 번호: 1006
    학생 번호: 1006
    학생 번호: 1006
 */

const studentPrinters = [];

for (let i = 0; i < 5; i++) {
  studentPrinters.push(function () {
    console.log('학생 번호:', 1001 + i);
  });
}

studentPrinters[0]();
studentPrinters[1]();
studentPrinters[2]();
studentPrinters[3]();
studentPrinters[4]();
