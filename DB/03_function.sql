-- 함수(function)
-- f(x) = x + 10, f(x,y) = x * y
-- 인수를 전달하면 어떠한 규칙적인 결과값이 나오도록 미리 정의된것
USE employees;

-- 1. 단일행 함수
-- 행당 하나의 결과 반환
-- 문자, 숫자, 날짜, 변환, 일반함수 등이 있음
-- => employees 테이블에 300,024명이 있다면 결과도 300,024행이 나온다. (행 하나하나에 함수가 적용됨)

-- 1-1) 문자 조작 함수
SELECT LOWER('SQL Course') FROM DUAL;
-- => DUAL이란? 오라클 MS-SQL 등 최초 DB 문법에는 SELECT, FROM은 무조건 필요한 문법이었음
--    이때, 특정 테이블을 조회하지 않고 리터럴을 SELECT 하는 경우 딱히 FROM 절이 필요없지만 문법상 반드시 존재해야하기 때문에 DUAL이라는 공용 테이블을 사용했음
-- 	  이후 나온 DB들에서는 점점 DUAL이 있기는 하나 문법상 SELECT만 존재해도 되도록 변경됨
SELECT LOWER('SQL Course');	-- sql course
SELECT UPPER('SQL Course'); -- SQL COURSE

SELECT CONCAT('Hello', 'World');	-- HelloWorld
SELECT SUBSTR('HelloWorld', 1, 5);	-- Hello	(1번째 글자부터 5글자, SQL은 위치가 0이 아니라 1부터 시작!)
SELECT SUBSTR('HelloWorld', 6);		-- World	(개수를 생략하면 끝까지)
SELECT LEFT('HelloWorld', 5);		-- Hello	(왼쪽에서 5글자)
SELECT RIGHT('HelloWorld', 5);		-- World	(오른쪽에서 5글자)
SELECT INSTR('HelloWorld', 'W');	-- 6		(W가 몇 번째에 있는지, 없으면 0)
SELECT LENGTH('HelloWorld');		-- 10
SELECT LPAD(24000, 10, '*');		-- *****24000
SELECT RPAD(24000, 10, '*');		-- 24000*****
SELECT REPLACE('JACK and JUE', 'J', 'BL');	-- BLACK and BLUE
SELECT TRIM('H' FROM 'HelloWorld');	-- elloWorld	(앞뒤에 있는 H만 제거, 가운데 글자는 그대로)
SELECT TRIM('   Hello   ');			-- Hello		(문자를 지정하지 않으면 앞뒤 공백 제거)

-- LENGTH와 CHAR_LENGTH 차이 (중요)
-- LENGTH 는 "바이트 수", CHAR_LENGTH 는 "글자 수"
-- 한글은 utf8mb4 에서 한 글자가 3바이트라서 결과가 다르다.
SELECT LENGTH('홍길동');			-- 9
SELECT CHAR_LENGTH('홍길동');		-- 3
-- => 글자 수를 셀 때는 CHAR_LENGTH 를 사용하는 습관

-- 테이블에 적용하기
-- 이름은 대문자, 이름 첫 글자만 출력
SELECT emp_no
	 , UPPER(last_name) AS last_name
     , SUBSTR(first_name, 1, 1) AS initial
  FROM employees;

-- 1-2) 숫자함수
SELECT ROUND(45.926, 2);		-- 45.93
SELECT ROUND(45.926, 0);		-- 46		(소수 첫째 자리에서 반올림)
SELECT ROUND(45.926, -1);		-- 50		(-1 은 일의 자리에서 반올림)
SELECT TRUNCATE(45.926, 2);		-- 45.92	(버림, 자릿수 생략 불가)
SELECT CEIL(45.1);				-- 46		(올림)
SELECT FLOOR(45.9);				-- 45		(내림)
SELECT ABS(-10);				-- 10		(절댓값)
SELECT MOD(1600, 300);			-- 100	(나눈 나머지)
SELECT 1600 % 300;				-- 100	(MOD와 같음)

-- 테이블에 적용하기 : 연봉(salary)을 월급으로 (12로 나누고 반올림)
SELECT emp_no
	 , salary
     , ROUND(salary / 12) AS monthly
  FROM salaries;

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
SELECT QUARTER('2026-05-24'); -- 2	(분기 : 1~3월 1분기, 4~6월 2분기 ...)
SELECT DAYNAME('2026-05-24'); -- Sunday	(요일 이름)
SELECT DAYOFWEEK('2026-05-24'); -- 1	(1 = 일요일, 2 = 월요일 ... 7 = 토요일)
SELECT LAST_DAY('2026-02-10'); -- 2026-02-28 (그 달의 마지막 날)

-- 날짜 증가/감소
SELECT DATE_ADD(CURDATE(), INTERVAL 10 DAY);
SELECT DATE_ADD(CURDATE(), INTERVAL 2 MONTH);
SELECT DATE_SUB(CURDATE(), INTERVAL 7 DAY);
-- 단축 문법
SELECT NOW() + INTERVAL 3 DAY;
SELECT NOW() - INTERVAL 1 MONTH;
-- => 사용 가능 단위 (DAY MONTH YEAR HOUR MINUTE SECOND WEEK)


-- 날짜 차이 계산
SELECT DATEDIFF('2026-12-31', CURDATE());	-- 앞 날짜 - 뒤 날짜 (일 수)

-- 나이 계산
SELECT TIMESTAMPDIFF(YEAR, birth_date, CURDATE())
FROM EMPLOYEES;
-- => TIMESTAMPDIFF(단위, 시작, 끝) : 끝 - 시작 을 단위로 계산 (만 나이처럼 생일이 안 지났으면 1 적게 나온다)
-- => YEAR(CURDATE()) - YEAR(birth_date) 는 생일과 상관없이 연도만 빼서 "한국식 연 나이"에 가깝다.

-- 근속 개월 수
SELECT TIMESTAMPDIFF(MONTH, hire_date, CURDATE())
  FROM EMPLOYEES;
-- ※ employees 샘플 데이터는 2000년대 초반까지만 기록되어 있어서, 오늘 기준으로 계산하면 근속 30~40년처럼 크게 나온다. (정상)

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

-- 테이블에 적용하기
SELECT emp_no
	 , first_name
     , DATE_FORMAT(hire_date, '%Y년 %m월 %d일') AS hire
  FROM employees;

-- 반대로 문자열을 날짜로 바꾸기 : STR_TO_DATE(문자열, 그 문자열의 형식)
SELECT STR_TO_DATE('2026/05/24', '%Y/%m/%d');	-- 2026-05-24 (DATE 타입)

-- 1-4) 데이터 타입 변환 함수
-- 타입확인 (typeof() 오라클에는 존재하지만 MySQL에는 없음)
DESC EMPLOYEES;
SELECT '100' + 50;	-- 문자열로 연산되었다면 10050, MySQL 에서는 자동 형변환이 좋은 편 => 150
-- 주의! JS 처럼 + 로 문자열이 이어 붙지 않는다. 문자열 연결은 반드시 CONCAT()
SELECT 'abc' + 1;	-- 1 (숫자로 바꿀 수 없는 문자는 0으로 바뀐다, 경고 발생)

-- CAST(값 AS 타입)
SELECT CAST(123 AS CHAR);	-- '123' 으로 출력 되었음
SELECT CONVERT(123, CHAR);	-- 동일한 기능

SELECT CAST('100' AS SIGNED);	-- 숫자 100으로 출력됨, SIGNED(부호있음) UNSIGNED(부호없음)
SELECT CAST('99.99' AS DECIMAL(10,2));	-- 99.99

SELECT FORMAT(1234567, 0);	-- 1,234,567 숫자를 3자리마다 콤마(,)가 있는 문자열로 출력함
SELECT FORMAT(1234567.8912, 2);	-- 소수점 2째자리 까지 출력, 3번째 자리에서 반올림
-- 주의! FORMAT 결과는 "문자열"이라서 그 결과로 정렬하면 숫자 순서가 아니라 글자 순서로 정렬된다.
--       정렬은 원래 숫자 컬럼으로 하고, FORMAT 은 보여줄 때만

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

-- 1-5) 일반 함수 (NULL 처리, 조건 처리)
-- NULL이란? "값이 없음(모름)" 을 뜻한다. 0 이나 빈 문자열('')과 다르다.
-- NULL 과 연산하면 결과는 무조건 NULL
SELECT 100 + NULL;					-- NULL
SELECT CONCAT('Hello', NULL);		-- NULL

-- IFNULL(값, 대체값) : 값이 NULL이면 대체값
SELECT IFNULL(NULL, '없음');			-- 없음
SELECT IFNULL('홍길동', '없음');		-- 홍길동

-- COALESCE(값1, 값2, 값3, ...) : NULL이 아닌 첫 번째 값 (ANSI 표준, 다른 DB에서도 동일)
SELECT COALESCE(NULL, NULL, '세번째');	-- 세번째

-- NULLIF(값1, 값2) : 두 값이 같으면 NULL, 다르면 값1  (0으로 나누기 방지에 사용)
SELECT 100 / NULLIF(0, 0);			-- NULL (에러 대신 NULL)

-- IF(조건, 참일때, 거짓일때) : MySQL 전용
SELECT emp_no
	 , first_name
     , IF(gender = 'M', '남자', '여자') AS gender_kr
  FROM employees;

-- CASE WHEN : 조건이 여러 개일 때 (ANSI 표준, 가장 많이 씀)
-- 기본문법)
-- CASE WHEN 조건1 THEN 결과1
--      WHEN 조건2 THEN 결과2
--      ELSE 그 외 결과
-- END
SELECT emp_no
	 , salary
     , CASE WHEN salary >= 100000 THEN '고연봉'
			WHEN salary >= 60000  THEN '중간'
            ELSE '기본'
	   END AS salary_grade
  FROM salaries;
-- => 위에서부터 차례로 검사해서 처음 맞는 조건의 결과를 쓴다. (그래서 큰 조건을 먼저 쓴다)

-- employees DB에서 자주 쓰는 패턴
-- dept_emp, titles, salaries 테이블의 to_date 가 '9999-01-01' 이면 "현재" 기록이라는 뜻이다.
-- (퇴사했거나 부서를 옮긴 기록은 실제 끝난 날짜가 들어 있다)
SELECT emp_no
	 , dept_no
     , to_date
     , CASE WHEN to_date = '9999-01-01' THEN '현재 소속'
			ELSE '과거 소속'
	   END AS status
  FROM dept_emp;


-- 2. 여러행 함수
-- 행 집합당 하나의 결과 반환
-- 여러 행이 하나의 행이 될것이므로 집계하는 상황에서 많이 나옴
-- 예) SUM, AVG, MAX, MIN, COUNT
-- => 04_group.sql 에서 GROUP BY 와 함께 학습


-- ======================================================================
-- < 연습문제 >
-- 1. employees 테이블로부터 emp_no, 성과 이름을 합친 전체 이름(Full Name), 입사일을 출력하시오.
--    전체 이름은 "FACELLO Georgi" 처럼 성은 대문자로, 입사일은 "1986년 06월 26일" 형식으로 출력하시오.
SELECT emp_no
	 , CONCAT(UPPER(last_name), ' ', first_name) AS "Full Name"
     , DATE_FORMAT(hire_date, '%Y년 %m월 %d일') AS "Hire Date"
  FROM employees;

-- 2. employees 테이블로부터 first_name 이 4글자 이하인 직원의 emp_no, first_name, 글자 수를 출력하시오.
SELECT emp_no
	 , first_name
     , CHAR_LENGTH(first_name) AS name_length
  FROM employees
 WHERE CHAR_LENGTH(first_name) <= 4;

-- 3. employees 테이블로부터 입사 당시 나이(입사일 기준 만 나이)를 구해
--    emp_no, birth_date, hire_date, 입사 당시 나이(hire_age)를 출력하고 입사 당시 나이가 어린 순으로 정렬하시오.
SELECT emp_no
	 , birth_date
     , hire_date
     , TIMESTAMPDIFF(YEAR, birth_date, hire_date) AS hire_age
  FROM employees
 ORDER BY hire_age;

-- 4. salaries 테이블로부터 현재 받고 있는 급여(to_date = '9999-01-01')만 조회하여
--    emp_no, 연봉(콤마 표시), 월급(소수점 버림, 콤마 표시)을 출력하시오.
SELECT emp_no
	 , FORMAT(salary, 0) AS salary
     , FORMAT(TRUNCATE(salary / 12, 0), 0) AS monthly
  FROM salaries
 WHERE to_date = '9999-01-01';

-- 5. employees 테이블로부터 emp_no, first_name, 성별(남자/여자), 입사 시기를 출력하시오.
--    입사 시기는 입사 연도가 1990년 미만이면 '80년대 입사', 1995년 미만이면 '90년대 초반 입사', 그 외는 '90년대 후반 이후 입사'
SELECT emp_no
	 , first_name
     , IF(gender = 'M', '남자', '여자') AS gender_kr
     , CASE WHEN YEAR(hire_date) < 1990 THEN '80년대 입사'
			WHEN YEAR(hire_date) < 1995 THEN '90년대 초반 입사'
            ELSE '90년대 후반 이후 입사'
	   END AS hire_period
  FROM employees;
