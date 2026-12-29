-- 서브 쿼리 (Subquery)
-- 하나의 쿼리(select, from, where등)를 괄호로 감싼 후 where절의 조건이나
-- from절에 테이블, select절 등에 활용할 수 있다.

-- 1. where절에 서브쿼리가 사용된경우
-- 직원들의 평균 급여보다 급여가 높은 직원들만 출력
select avg(salary)
  from salaries;

select *
  from salaries
 where salary > (select avg(salary) from salaries)
 ; 
 
-- 10001번 사원보다 급여가 높은 사원 출력
select *
  from salaries
 where salary > (select max(salary) from salaries where emp_no = '10001'); 
-- Error Code: 1242. Subquery returns more than 1 row
-- 급여를 비교하기 위해서 서브쿼리 결과가 1건이 나와야 하는데 10001번 사원의 급여는 여러개(히스토리)이므로 오류발생

-- 2. from절에 서브쿼리가 사용된 경우 (inline view)
-- 직원별 최신 급여 출력
select *
  from employees;

select *
  from salaries;

-- 직원별 최신 급여부터 만든 후 employees 테이블과 join
select emp_no, max(salary)
  from salaries
 group by emp_no
;

select *
  from employees e
  join (select emp_no, max(salary)
		  from salaries
		 group by emp_no) s
    on e.emp_no = s.emp_no
;     

  

