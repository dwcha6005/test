/*
  [순서06] lazy로 불러올 "무거운" 컴포넌트

  실제로는 차트 라이브러리, 에디터, 지도처럼 용량이 큰 화면이라고 생각한다.
  이 파일은 [차트 보기]를 누를 때 처음으로 내려받는다. (Network 탭에서 확인)
*/
export default function HeavyChart() {
  const data = [
    { month: "1월", sales: 120 },
    { month: "2월", sales: 90 },
    { month: "3월", sales: 160 },
    { month: "4월", sales: 140 },
  ];
  const max = Math.max(...data.map((d) => d.sales));

  return (
    <div>
      <h3>월별 매출 차트 (lazy로 불러온 컴포넌트)</h3>
      {data.map((d) => (
        <div key={d.month} style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}>
          <span style={{ width: 40 }}>{d.month}</span>
          <div style={{ width: (d.sales / max) * 300, height: 18, background: "royalblue" }} />
          <span>{d.sales}</span>
        </div>
      ))}
    </div>
  );
}
