-- 함수(function)
-- f(x) = x + 10, f(x,y) = x * y
-- 인수를 전달하면 어떠한 규칙적인 결과값이 나오도록 미리 정의된것

-- 1. 단일행 함수
-- 행당 하나의 결과 반환
-- 문자, 숫자, 날짜, 변환, 일반함수 등이 있음

-- 1-1) 문자 조작 함수
SELECT LOWER('SQL Course') FROM DUAL;
-- => DUAL이란? 오라클 MS-SQL 등 최초 DB 문법에는 SELECT, FROM은 무조건 필요한 문법이었음
--    이때, 특정 테이블을 조회하지 않고 리터럴을 SELECT 하는 경우 딱히 FROM 절이 필요없지만 문법상 반드시 존재해야하기 때문에 DUAL이라는 공용 테이블을 사용했음
-- 	  이후 나온 DB들에서는 점점 DUAL이 있기는 하나 문법상 SELECT만 존재해도 되도록 변경됨
SELECT LOWER('SQL Course');	-- sql course
SELECT UPPER('SQL Course'); -- SQL COURSE

SELECT CONCAT('Hello', 'World');	-- HelloWorld
SELECT SUBSTR('HelloWorld', 1, 5);	-- Hello
SELECT LENGTH('HelloWorld');		-- 10
SELECT LPAD(24000, 10, '*');		-- *****24000
SELECT RPAD(24000, 10, '*');		-- 24000*****
SELECT REPLACE('JACK and JUE', 'J', 'BL');	-- BLACK and BLUE
SELECT TRIM('H' FROM 'HelloWorld');

-- 1-2) 숫자함수
SELECT ROUND(45.926, 2);		-- 45.93
SELECT TRUNCATE(45.926, 2);		-- 45.92		
SELECT MOD(1600, 300);			-- 100	(나눈 나머지)

-- 1-3) 날짜 조작 함수
SELECT NOW();				-- 2026-05-24 12:49:42
SELECT CURRENT_TIMESTAMP();	-- 동일
SELECT CURDATE();			-- 2026-05-24
SELECT CURRENT_DATE();		-- 2026-05-24
SELECT CURTIME();			-- 12:51:33
SELECT CURRENT_TIME();		-- 12:51:50

SELECT YEAR('2026-05-24');	-- 2026
SELECT YEAR(NOW());			-- 2026
SELECT MONTH('2026-05-24');	-- 5
SELECT DAY('2026-05-24');	-- 24
SELECT HOUR(NOW());
SELECT MINUTE(NOW());
SELECT SECOND(NOW());
SELECT QUARTER('2026-05-24'); -- 분기

-- 날짜 증가/감소
SELECT DATE_ADD(CURDATE(), INTERVAL 10 DAY);
SELECT DATE_ADD(CURDATE(), INTERVAL 2 MONTH);
SELECT DATE_SUB(CURDATE(), INTERVAL 7 DAY);
-- 단축 문법
SELECT NOW() + INTERVAL 3 DAY;
SELECT NOW() - INTERVAL 1 MONTH;
-- => 사용 가능 단위 (DAY MONTH YEAR HOUR MINUTE SECOND WEEK)


-- 날짜 차이 계산
SELECT DATEDIFF('2026-12-31', CURDATE());

-- 나이 계산
SELECT TIMESTAMPDIFF(YEAR, birth_date, CURDATE())
FROM EMPLOYEES;

-- 근속 개월 수
SELECT TIMESTAMPDIFF(MONTH, hire_date, CURDATE())
  FROM EMPLOYEES;

-- 날짜 형식 바꾸기 (중요)
SELECT DATE_FORMAT(NOW(), '%Y-%m-%d');
-- 포멧	의미			예
-- ----------------------
-- %Y	4자리 연도		2026
-- %y	2자리 연도		26
-- %m	월(2자리)		05
-- %c	월			5
-- %d	일(2자리)		24
-- %H	24시간		14
-- %i	분			30
-- %s	초			20
-- %W	요일명		Sunday
-- ========================
SELECT DATE_FORMAT(NOW(), '%Y년 %m월 %d일');

-- 1-4) 데이터 타입 변환 함수 
-- 타입확인 (typeof() 오라클에는 존재하지만 MySQL에는 없음)
DESC EMPLOYEES;
SELECT '100' + 50;	-- 문자열로 연산되었다면 10050, MySQL 에서는 자동 형변환이 좋은 편

-- CAST(값 AS 타입)
SELECT CAST(123 AS CHAR);	-- '123' 으로 출력 되었음
SELECT CONVERT(123, CHAR);	-- 동일한 기능

SELECT CAST('100' AS SIGNED);	-- 숫자 100으로 출력됨, SIGNED(부호있음) UNSIGNED(부호없음)
SELECT CAST('99.99' AS DECIMAL(10,2));	-- 

SELECT FORMAT(1234567, 0);	-- 1,234,567 숫자를 3자리마다 콤마(,)가 있는 문자열로 출력함
SELECT FORMAT(1234567.8912, 2);	-- 소수점 2째자리 까지 출력, 3번째 자리에서 반올림

-- CAST 값 AS 타입 <-- 타입에 올수 있는 것들
-- 타입		설명				예시
-- ------------------------------------------
-- CHAR			문자열			CAST(100 AS CHAR)
-- SIGNED		정수(음수 가능)		CAST('100' AS SIGNED)
-- UNSIGNED		양수 정수			CAST('100' AS UNSIGNED)	<-- 음수 전달시 문제될수 있음
-- DECIMAL(p,s)	고정 소수점			CAST('99.99' AS DECIMAL(10,2)) <-- p 전체자리수, s 소수 자리수
-- FLOAT		실수				CAST('3.14' AS FLOAT)
-- DOUBLE		실수(더 정밀)		CAST('3.14' AS DOUBLE)
-- DATE			날짜				CAST('2026-05-24' AS DATE)
-- DATETIME		날짜+시간			CAST('2026-05-24 15:30:00' AS DATETIME)
-- TIME			시간				CAST('15:30:00' AS TIME)
-- YEAR			연도				CAST('2026' AS YEAR)
-- JSON			JSON 타입			CAST('{"name":"kim"}' AS JSON)
-- BINARY		바이너리 문자열		CAST('abc' AS BINARY)
-- ------------------------------------------------------


-- 2. 여러행 함수
-- 행 집합당 하나의 결과 반환
-- 여러 행이 하나의 행이 될것이므로 집계하는 상황에서 많이 나옴


