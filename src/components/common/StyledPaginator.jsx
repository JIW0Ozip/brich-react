import styles from "./Paginator.module.css";
export default function StyledPaginator({
  havePrevPageGroup,
  prevGroupStartPageNo,
  groupStartPageNo,
  groupEndPageNo,
  pageNo,
  haveNextPageGroup,
  nextGroupStartPageNo,
  pageCount,
  onMove,
}) {
  const numbers = [];
  for (let i = groupStartPageNo; i <= groupEndPageNo; i++) {
    numbers.push(i);
  }

  return (
    <ul className={styles.paginator}>
      {havePrevPageGroup && (
        <>
          <li>
            <div data-page-no="0" onClick={onMove.bind(this, 0)}>
              처음
            </div>
          </li>
          <li>
            <div
              data-page-no={prevGroupStartPageNo}
              onClick={onMove.bind(this, groupStartPageNo - 1)}
            >
              이전
            </div>
          </li>
        </>
      )}

      {numbers.map((number) => (
        <li
          key={number}
          className={pageNo === number ? styles.active : ""}
          onClick={onMove.bind(this, number)}
        >
          <div data-page-no={number}>{number + 1}</div>
        </li>
      ))}

      {haveNextPageGroup && (
        <>
          <li onClick={onMove.bind(this, groupEndPageNo + 1)}>
            <div data-page-no={nextGroupStartPageNo}>다음</div>
          </li>
          <li>
            <div
              data-page-no={pageCount - 1}
              onClick={onMove.bind(this, pageCount - 1)}
            >
              마지막
            </div>
          </li>
        </>
      )}
    </ul>
  );
}
